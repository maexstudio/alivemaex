/* ALIVEMAEX · Signup-Endpoint (Vercel Serverless)
   Speichert E-Mails in Supabase (Tabelle alivemaex_signups, siehe supabase/schema.sql).
   Env in Vercel: SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY — ohne sie antwortet
   der Endpoint ehrlich mit not_configured statt E-Mails zu verlieren.
   ACHTUNG: Es gibt (noch) kein Double-Opt-in. Einträge sind unbestätigt und
   dürfen erst nach Bestätigung für Newsletter-Versand genutzt werden. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Drossel im Speicher (je Serverless-Instanz, kein globaler Zähler):
   5 Versuche je IP und 3 je Adresse in 10 Minuten. Bremst Massen-Eintragen
   fremder Adressen, ersetzt aber kein Double-Opt-in. */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT_IP = 5;
const LIMIT_EMAIL = 3;
const hits = new Map();

function limited(key, limit, now = Date.now()) {
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (now - v.start > WINDOW_MS) hits.delete(k);
  }
  const e = hits.get(key);
  if (!e || now - e.start > WINDOW_MS) {
    hits.set(key, { start: now, n: 1 });
    return false;
  }
  e.n += 1;
  return e.n > limit;
}

function clientIp(req) {
  const real = String(req.headers["x-real-ip"] || "").trim();
  if (real) return real;
  return String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
}

function parseBody(req) {
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  return body && typeof body === "object" ? body : {};
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, reason: "method_not_allowed" });
    return;
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    res.status(503).json({ ok: false, reason: "not_configured" });
    return;
  }

  if (limited(`ip:${clientIp(req)}`, LIMIT_IP)) {
    res.status(429).json({ ok: false, reason: "rate_limited" });
    return;
  }

  const body = parseBody(req);

  // Honeypot: Menschen füllen das versteckte "website"-Feld nie aus.
  if (body.website) {
    res.status(200).json({ ok: true });
    return;
  }

  const email = String(body.email || "").trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 200) {
    res.status(400).json({ ok: false, reason: "invalid_email" });
    return;
  }

  if (limited(`mail:${email}`, LIMIT_EMAIL)) {
    res.status(429).json({ ok: false, reason: "rate_limited" });
    return;
  }

  const insert = await fetch(
    `${url}/rest/v1/alivemaex_signups?on_conflict=email`,
    {
      method: "POST",
      headers: {
        apikey: key,
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        prefer: "resolution=ignore-duplicates",
      },
      body: JSON.stringify({
        email,
        source: typeof body.source === "string" ? body.source.slice(0, 40) : "landing",
        locale: String(req.headers["accept-language"] || "").slice(0, 32) || null,
      }),
    },
  );

  if (!insert.ok && insert.status !== 409) {
    res.status(502).json({ ok: false, reason: "store_failed" });
    return;
  }

  res.status(200).json({ ok: true });
};

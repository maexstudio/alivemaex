# alivemaex.com → Official Website · Umbauplan

Stand 05.11.2026 · Vorbild: fontainesdc.com. Wir übernehmen das **Prinzip**, nicht den Look
(kein Blau, keine Frakturschrift, keine Kopie ihrer Gestaltung).

## Das Prinzip

1. **Die Seite erklärt nicht, was ALIVEMAEX ist, sondern zeigt, was gerade passiert.**
   Kein Genre, kein Claim. Titel: `ALIVEMAEX | Official Website` (schon umgestellt).
2. **Die aktuelle Ära bestimmt alles.** Das aktuelle Release gibt Bild, Farbe und Ansage vor.
   Mit dem nächsten Release wechselt die ganze Seite mit.
3. **Oben steht immer eine Ansage + zwei Knöpfe.** z. B. „boys never bleed – out now“ · listen · watch.
4. **Danach nur Lebenszeichen:** Musik, Live, Video, Releases, Signup. Kein Fließtext auf der Startseite.

## Neue Startseite (Reihenfolge)

| # | Block | Inhalt | Heute |
|---|-------|--------|-------|
| 1 | **Hero** | Vollbild-Visual der aktuellen Ära (Video/Bild), unten links: nächste Station (falls Show) + Release-Ansage + 2 Knöpfe | gibt es, nur Ansage/Knöpfe schärfen |
| 2 | **Drei Türen** | MUSIC · LIVE · VIDEO als große Kacheln (später STORE, wenn Merch kommt) | fehlt |
| 3 | **Aktuelles Release** | Cover groß, Datum, „listen“ (alle Dienste), ggf. Vinyl/Bandcamp | steckt im Katalog |
| 4 | **Live** | Terminliste: Datum · Ort · Stadt · Tickets/Ausverkauft; leer = „no dates yet – sign up“ | fehlt |
| 5 | **Video** | neuestes Video groß (2-Klick YouTube bleibt), „more videos“ | gibt es (betonwüstengrau) |
| 6 | **Releases** | Diskografie mit Datum, buy/stream; ältere einklappbar | gibt es (Katalog) |
| 7 | **Sign up** | E-Mail (+ optional Stadt fürs Tour-Routing), Datenschutz-Hinweis | gibt es (nur E-Mail) |
| 8 | **Laufband** | „BOYS NEVER BLEED – OUT NOW •“ endlos am Seitenende | fehlt |
| 9 | Footer | Socials, booking/press, Impressum/Datenschutz | gibt es |

## Ära-System (der eigentliche Hebel)

Eine Datei `assets/era.js` (oder JSON) hält die aktuelle Ära:
`title`, `status` (coming / out now), `date`, `accent` (Farbe aus dem Cover), `hero` (Bild/Video),
`links` (Dienste), `nextShow`. Hero, Akzentfarbe, Laufband und Release-Block lesen daraus.
→ Neues Release = eine Datei ändern, ganze Seite dreht. RAUMRISS kann später dort einspeisen.

## Unterseiten

- `/music` – alle Releases (ersetzt `releases.html`, das veraltet ist)
- `/live` – alle Termine (neu)
- `/video` – gibt es
- `/about` – Bio, Presse-Kit, Fotos, Booking (gibt es, bleibt)
- `/boys-never-bleed` – Release-Seite; alter Pre-Save-Text in der Beschreibung muss raus
- `/kontakt`, `/datenschutz`, Impressum – bleiben

## Phasen

1. **Aufräumen** (klein, sofort): Titel ✓, Genre-Daten raus ✓, alte Pre-Save-Texte, `releases.html` an Katalog angleichen.
2. **Ära-System + Hero-Ansage + Laufband** – aktuell „boys never bleed“, vorbereitet fürs neue Release.
3. **Drei Türen + Live-Block + `/live`** – auch ohne Termine sinnvoll (Signup-Brücke).
4. **Neues Release einspielen** – sobald Titel, Cover, Datum, Links feststehen; erst „coming“ mit Pre-Save, dann „out now“.
5. **Optional Store** – nur wenn Merch/Vinyl kommt (Bandcamp-Verlinkung reicht für den Anfang).

Jede Phase: lokal ansehen → Max sagt ja → Push auf `main` (Vercel deployt).

## Offene Fragen an Max

- **Gate:** Der schwarze „click“-Eingang (für den Ton) – behalten oder weg? Fontaines hat keinen, man ist sofort drin.
- **Live:** Gibt es Termine, oder erst mal „no dates yet“?
- **Neues Release:** Titel, Datum, Cover/Farbe – wann?
- **Store:** Merch/Vinyl geplant, oder nur Bandcamp-Link?
- **alivetools:** Sollen die alivetools auf der Musikerseite vorkommen (eigene Tür „TOOLS“), oder bleiben sie getrennt auf alivenine.com?

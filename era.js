/* ============================================================
   ÄRA – das aktuelle Release bestimmt die Startseite.
   Neues Release? Nur diese Datei ändern:
   Ansage oben, Hör-Fenster, Akzentfarbe und Laufband drehen mit.
   ============================================================ */
window.ERA = {
  title:  'boys never bleed',
  status: 'out',              // 'coming' = noch nicht draußen (zeigt Datum + pre-save) · 'out' = out now
  date:   '2026-08-14',
  accent: '#1E74D9',          // Farbe aus dem Cover – färbt Laufband und Lichter
  cover:  'assets/web/cover-bnb.jpg',

  // Hör-Wege im Fenster hinter „listen“ (bei 'coming' die Pre-Save-Links eintragen)
  links: [
    ['spotify',     'https://open.spotify.com/album/1gdzzanOQw8b0aO6wMvihj'],
    ['apple music', 'https://music.apple.com/de/album/6791152122'],
    ['youtube',     'https://www.youtube.com/playlist?list=OLAK5uy_ntBfAZw9ErvRxPE4p9piQqj8yUPquB7Mw'],
    ['tidal',       'https://tidal.com/album/543289828'],
    ['deezer',      'https://www.deezer.com/album/1029722522'],
    ['amazon',      'https://music.amazon.com/albums/B0H8YVY9W5']
  ],

  // zweiter Knopf neben „listen“
  second: { label: 'watch', href: 'video' },

  // nächste Show – leer lassen, solange keine ansteht. z. B. { city: 'berlin', venue: 'säälchen', date: '2026-12-12' }
  nextShow: null
};

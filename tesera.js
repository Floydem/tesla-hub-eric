"use strict";
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const icons = {
  home: '<path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7"/>',
  car: '<path d="m4 12 2-6h12l2 6M3 12h18v7H3zM6 19v2m12-2v2M6 15h2m8 0h2"/>',
  film: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="m3 8 17-5 1 4M7 7l3-4m4 2 3-4M3 12h18"/>',
  tv: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8m-4-3v3"/>',
  game: '<path d="M7 7h10c3 0 4 3 5 7l-1 4c-.5 2-3 2-4 0l-2-2H9l-2 2c-2 2-4 1-5-1l1-5c1-3 2-5 4-5Z"/><path d="M6 12h6m-3-3v6m6-3h.1m3 2h.1"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7ZM22 2 11 13"/>',
  music:
    '<path d="M9 18V5l12-3v13M9 18c0 3-6 4-6 1s6-4 6-1Zm12-3c0 3-6 4-6 1s6-4 6-1Z"/>',
  gauge:
    '<path d="M4 20a10 10 0 1 1 16 0M12 14l5-6M5 13h2m10 0h2M12 4v2"/><circle cx="12" cy="14" r="1.5"/>',
  screen:
    '<rect x="2" y="3" width="20" height="15" rx="2"/><path d="M6 21h12m-7-13 5 3-5 3z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  nav: '<path d="m3 11 19-9-9 19-2-8-8-2Z"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 10h18"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  cloud: '<path d="M5 17a4 4 0 0 1 0-8 7 7 0 0 1 13 1 4 4 0 1 1 1 7Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  star: '<path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2 6-6 2 2-6z"/>',
};
function ico(n, cls = "") {
  return (
    '<svg class="' +
    cls +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (icons[n] || icons.grid) +
    "</svg>"
  );
}
const sections = [
  ["cinema", "Cinéma", "Films & séries", "film"],
  ["live", "Live TV", "Direct · replay", "tv"],
  ["arcade", "Arcade", "Jeux locaux · cloud gaming", "game"],
  ["connect", "Connect", "Telegram · IA · messagerie", "send"],
  ["audio", "Audio", "Musique · podcasts · radio", "music"],
  ["cockpit", "Cockpit", "Vitesse GPS · navigation", "gauge"],
  ["rear", "Écran arrière", "Divertissement passagers", "screen"],
  ["tools", "Outils", "Agenda · apps · réglages", "grid"],
];
const catalog = {
  cinema: [
    ["YouTube", "https://www.youtube.com/", "Vidéos"],
    ["Netflix", "https://www.netflix.com/", "Films et séries"],
    ["Prime Video", "https://www.primevideo.com/", "Films et séries"],
    ["Disney+", "https://www.disneyplus.com/", "Disney, Marvel, Pixar"],
    ["Apple TV", "https://tv.apple.com/", "Apple Originals"],
    ["HBO Max", "https://www.hbomax.com/", "Films et séries"],
    ["CANAL+", "https://www.canalplus.com/", "Cinéma et séries"],
    ["Plex", "https://app.plex.tv/", "Bibliothèque personnelle"],
    ["ARTE", "https://www.arte.tv/fr/", "Documentaires et cinéma"],
  ],
  live: [
    ["TF1+", "https://www.tf1.fr/", "Direct et replay"],
    ["France TV", "https://www.france.tv/", "Chaînes publiques"],
    ["M6+", "https://www.m6.fr/", "Direct et replay"],
    ["Molotov", "https://www.molotov.tv/", "Télévision"],
    ["Pluto TV", "https://pluto.tv/", "Chaînes gratuites"],
    ["ARTE", "https://www.arte.tv/fr/", "Direct et replay"],
    ["Twitch", "https://www.twitch.tv/", "Streaming"],
    ["Kick", "https://kick.com/", "Streaming"],
    ["franceinfo", "https://www.franceinfo.fr/", "Actualités"],
    ["Eurosport", "https://www.eurosport.fr/", "Sport"],
  ],
  arcade: [
    ["Family Arcade", "./family-arcade/", "Jeux locaux"],
    ["Volt Runner", "./finger-drift/", "Jeu de conduite"],
    ["Xbox Cloud Gaming", "https://www.xbox.com/play", "Cloud gaming"],
    ["GeForce NOW", "https://play.geforcenow.com/", "Cloud gaming PC"],
    ["CrazyGames", "https://www.crazygames.com/", "Jeux web"],
    ["Poki", "https://poki.com/fr", "Jeux web"],
    ["AirConsole", "https://www.airconsole.com/", "Multijoueur"],
    ["Lichess", "https://lichess.org/", "Échecs"],
    ["GeoGuessr", "https://www.geoguessr.com/", "Géographie"],
    ["Board Game Arena", "https://fr.boardgamearena.com/", "Jeux de société"],
    ["itch.io", "https://itch.io/games/html5", "Jeux indépendants"],
    ["CardGames.io", "https://cardgames.io/", "Cartes et solitaire"],
  ],
  connect: [
    ["Telegram", "https://web.telegram.org/", "Messagerie"],
    ["WhatsApp", "https://web.whatsapp.com/", "Messagerie"],
    ["Messenger", "https://www.messenger.com/", "Messagerie"],
    ["Discord", "https://discord.com/app", "Communautés"],
    ["ChatGPT", "https://chatgpt.com/", "Assistant IA"],
    ["Grok", "https://grok.com/", "Assistant IA"],
    ["Gemini", "https://gemini.google.com/", "Assistant IA"],
    ["Claude", "https://claude.ai/", "Assistant IA"],
    ["Home Assistant", "https://my.home-assistant.io/", "Domotique"],
  ],
  audio: [
    ["Spotify", "https://open.spotify.com/", "Musique et podcasts"],
    ["Apple Music", "https://music.apple.com/", "Musique"],
    ["Deezer", "https://www.deezer.com/", "Musique"],
    ["YouTube Music", "https://music.youtube.com/", "Musique"],
    ["SoundCloud", "https://soundcloud.com/", "Découverte musicale"],
    ["TuneIn", "https://tunein.com/", "Radios"],
    ["Radio Garden", "https://radio.garden/", "Radios du monde"],
    ["Radio France", "https://www.radiofrance.fr/", "Radios et podcasts"],
  ],
  tools: [
    ["Google Maps", "https://www.google.com/maps", "Cartographie"],
    ["Waze Live", "https://www.waze.com/live-map", "Circulation"],
    [
      "Superchargeurs",
      "https://www.tesla.com/findus",
      "Carte officielle Tesla",
    ],
    ["Windy", "https://www.windy.com/", "Radar météo"],
    ["Supercharge.info", "https://supercharge.info/map", "Réseau de recharge"],
    ["Dribe", "https://dribe.app/", "Sons moteur"],
    ["Google Actualités", "https://news.google.com/", "Actualités"],
    ["L’Équipe", "https://www.lequipe.fr/", "Sport"],
    ["Flightradar24", "https://www.flightradar24.com/", "Avions en temps réel"],
    ["Neal.fun", "https://neal.fun/", "Expériences interactives"],
    ["EarthCam", "https://www.earthcam.com/", "Webcams"],
    ["WindowSwap", "https://window-swap.com/", "Fenêtres du monde"],
    ["Drive & Listen", "https://driveandlisten.app/", "Balades virtuelles"],
    ["CyberDash", "https://cyberdash.net/", "Service externe"],
    ["Tescast", "https://tescast.app/", "Service externe"],
    ["Tesdash", "https://tesda.sh/", "Service externe"],
  ],
};
const read = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, v) => {
  try {
    localStorage.setItem(key, JSON.stringify(v));
    return true;
  } catch {
    return false;
  }
};
const customKey = "tesera.custom.v1",
  agendaKey = "ericTeslaHubCalendarV1";
let custom = read(customKey, null);
if (!Array.isArray(custom)) {
  const old = read("ericTeslaHubV44", {})?.custom;
  custom = Array.isArray(old)
    ? old
        .filter(
          (x) => x && typeof x.name === "string" && typeof x.url === "string",
        )
        .map((x) => ({
          name: x.name,
          url: x.url,
          section:
            {
              drive: "tools",
              media: "cinema",
              games: "arcade",
              discover: "tools",
              tools: "tools",
            }[x.section] || "tools",
        }))
    : [];
  save(customKey, custom);
}
let page = "home",
  gps = null,
  speed = null,
  wx = null,
  gpsNote = "GPS non activé",
  watch = null,
  lastWx = 0;
function btn(label, icon, go) {
  return (
    '<button class="action" data-go="' +
    go +
    '">' +
    ico(icon) +
    esc(label) +
    "</button>"
  );
}
function link(label, icon, url) {
  return (
    '<a class="action" href="' +
    esc(url) +
    '" target="_blank" rel="noopener noreferrer">' +
    ico(icon) +
    esc(label) +
    "</a>"
  );
}
function validUrl(s) {
  try {
    let u = new URL(s, location.href);
    return ["http:", "https:"].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}
const artPath = (name) => "assets/tesera/" + name + ".webp";
function tile([key, title, description, icon]) {
  return `<button class="tile" data-go="${key}"><img class="tile-art" src="${artPath(key)}" alt="">${ico(icon)}<strong>${title}</strong><small>${description}</small>${ico("chev", "arrow")}</button>`;
}
function upcoming() {
  const now = new Date();
  const date = localDate(now);
  const time = now.toTimeString().slice(0, 5);
  return events()
    .filter(
      (x) => x.date > date || (x.date === date && (!x.time || x.time >= time)),
    )
    .sort((a, b) =>
      (a.date + (a.time || "")).localeCompare(b.date + (b.time || "")),
    )[0];
}
function events() {
  const list = read(agendaKey, []);
  return Array.isArray(list)
    ? list.filter((x) => x && typeof x.date === "string")
    : [];
}
function dayLabel(iso, options = { day: "numeric", month: "long" }) {
  return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", options);
}
function home() {
  const next = upcoming();
  const nextTitle = next ? esc(next.title) : "Superchargeurs";
  const nextInfo = next
    ? esc(dayLabel(next.date) + (next.time ? " · " + next.time : ""))
    : "Trouver une borne";
  const tripTag = next
    ? '<button data-go="agenda"'
    : '<a href="https://www.tesla.com/findus" target="_blank" rel="noopener noreferrer"';
  return `<h1 class="sr">Accueil TesEra</h1><div class="summary">
    <button class="panel vehicle" data-go="cockpit"><img src="${artPath("juniper-quicksilver")}" alt=""><div><small>MON VÉHICULE</small><h2>Model Y</h2><p>Premium AWD · Quicksilver</p><div class="vehicle-speed"><b data-speed>—</b> km/h</div><small>Vitesse GPS</small></div></button>
    <button class="panel weather-card" data-go="weather"><span class="panel-title">Météo locale ${ico("chev")}</span><div class="weather-row"><span class="weather-symbol" data-wglyph>${ico("cloud")}</span><div><b class="reading" data-temp>—°</b><p data-weather>Activer la localisation</p><small data-wrange>Prévisions du jour</small></div></div></button>
    ${tripTag} class="panel trip"><span class="panel-title">${next ? "Prochain rendez-vous" : "Prochain trajet"} ${ico("chev")}</span><div class="trip-body">${ico(next ? "calendar" : "nav")}<div><h2>${nextTitle}</h2><p>${nextInfo}</p></div></div><img src="${artPath("charger")}" alt=""></${next ? "button" : "a"}>
  </div><div class="quick panel"><strong>Accès rapides</strong>${link("Navigation", "nav", "https://www.google.com/maps")}${link("Recharge", "bolt", "https://www.tesla.com/findus")}${btn("Écran arrière", "screen", "rear")}${btn("Agenda", "calendar", "agenda")}${btn("Mes apps", "grid", "custom")}</div>
  <div class="tiles">${sections.map(tile).join("")}</div>`;
}
function gauge() {
  let marks = "";
  for (let n = 0; n <= 220; n += 5) {
    const angle = ((-225 + (n * 270) / 220) * Math.PI) / 180;
    const point = (r) => [160 + r * Math.cos(angle), 153 + r * Math.sin(angle)];
    const major = n % 20 === 0;
    const [x1, y1] = point(128),
      [x2, y2] = point(major ? 115 : 122),
      [x, y] = point(96);
    marks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${major ? "#c3c4c7" : "#56595f"}" stroke-width="${major ? 2.5 : 1.5}"/>`;
    if (major)
      marks += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${n}</text>`;
  }
  return `<div class="dial"><svg viewBox="0 0 320 268" aria-label="Compteur gradué de 0 à 220 kilomètres par heure">${marks}<g id="needle" visibility="hidden"><path d="M288 153l-21 -3v6z" fill="#ff3048"/></g></svg><div class="dial-center"><b data-speed>—</b><span>km/h</span></div></div>`;
}
function cockpit() {
  return (
    head("Cockpit", "Conduite") +
    `<div class="cockpit"><article class="panel instruments">${gauge()}<small data-gps></small><button class="action primary gps-toggle" data-toggle-gps></button></article><div class="side-panels"><section class="night-map panel" aria-label="Carte de nuit"><div class="map-tiles"></div><span class="map-status"></span><span class="map-credit"><a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> · <a href="https://carto.com/attributions">© CARTO</a></span></section><button class="panel weather-card" data-go="weather"><span class="panel-title">Météo locale ${ico("chev")}</span><div class="weather-row"><span class="weather-symbol" data-wglyph></span><div><b class="reading" data-temp>—°</b><p data-weather>Activer la localisation</p><small data-wrange></small></div></div></button>${link("Telegram", "send", "https://web.telegram.org/")}</div></div>`
  );
}
function weatherPage() {
  return (
    head("Météo locale", "Conditions et prévisions à ta position GPS") +
    `<div class="panel detail-weather"><span class="weather-symbol" data-wglyph>${ico("cloud")}</span><div><b class="reading" data-temp>—°</b><h2 data-weather>Localisation requise</h2><p data-wrange></p></div><button class="action primary" data-gps-start>Actualiser à ma position</button></div><div class="weather-details" data-forecast></div>`
  );
}
function rear() {
  return (
    head("Écran arrière", "Espace passagers") +
    '<div class="tiles rear-links">' +
    sections
      .filter((x) => ["cinema", "live", "arcade", "audio"].includes(x[0]))
      .map(tile)
      .join("") +
    '</div><p class="footnote">Ouvre cette page dans le navigateur de l’écran utilisé. Les services de lecture nécessitent leur propre connexion.</p>'
  );
}
let selectedDate = localDate(new Date());
let calendarMonth = selectedDate.slice(0, 7);
let school = [];
fetch("v47-school.json")
  .then((r) => r.json())
  .then((data) => {
    school = data.ranges || [];
    if (page === "agenda") drawCalendar();
  })
  .catch(() => {});
function calendarMarkup() {
  const first = new Date(calendarMonth + "-01T12:00:00"),
    H = window.HUB_HOLIDAYS;
  const month = first.getMonth(),
    firstDay = H.add(first, -((first.getDay() + 6) % 7));
  const year = first.getFullYear(),
    holidays = [...H.fr(year), ...H.ch(year)],
    own = events();
  function entries(date) {
    return [
      ...holidays.filter((x) => x.date === date),
      ...school
        .filter(([start, end]) => date >= start && date <= end)
        .map((x) => ({ title: x[2], type: "vac" })),
      ...own.filter((x) => x.date === date).map((x) => ({ ...x, type: "me" })),
    ];
  }
  const days = Array.from({ length: 42 }, (_, i) => {
    const d = H.add(firstDay, i),
      date = localDate(d),
      hits = entries(date),
      current = date === selectedDate;
    return `<button class="cal-day ${d.getMonth() !== month ? "dim" : ""} ${current ? "selected" : ""}" data-day="${date}" aria-pressed="${current}" aria-label="${esc(dayLabel(date) + (hits.length ? " · " + hits.map((x) => x.title).join(", ") : ""))}">${d.getDate()}<span>${[...new Set(hits.map((x) => x.type))].map((type) => '<i class="' + type + '"></i>').join("")}</span></button>`;
  });
  const selected = entries(selectedDate);
  const label = {
    fr: "France",
    ch: "Neuchâtel",
    vac: "Vacances scolaires",
    me: "Rendez-vous",
  };
  return `<section class="panel month"><div class="month-nav"><button class="action" data-month="-1" aria-label="Mois précédent">‹</button><h2>${first.toLocaleDateString("fr-FR", { month: "long", year: "numeric" })}</h2><button class="action" data-month="1" aria-label="Mois suivant">›</button></div><div class="cal-grid">${["L", "M", "M", "J", "V", "S", "D"].map((x) => "<small>" + x + "</small>").join("")}${days.join("")}</div><button class="action" data-day="${localDate(new Date())}">Aujourd’hui</button></section>
  <section class="panel day-list"><h2>${dayLabel(selectedDate, { weekday: "long", day: "numeric", month: "long" })}</h2>${selected.map((x) => `<div class="day-event"><small>${esc(label[x.type])}${x.time ? " · " + esc(x.time) : ""}</small><strong>${esc(x.title)}</strong>${x.note ? "<p>" + esc(x.note) + "</p>" : ""}${x.type === "me" ? '<button class="action" data-delete-event="' + esc(x.id) + '">Supprimer</button>' : ""}</div>`).join("") || '<p class="sub">Aucun événement ce jour.</p>'}</section>`;
}
function drawCalendar() {
  const el = document.querySelector("#calendar");
  if (el) el.innerHTML = calendarMarkup();
}
function agenda() {
  return (
    head(
      "Agenda",
      "Rendez-vous · Fériés France et Neuchâtel · Vacances zone A",
    ) +
    `<div class="calendar" id="calendar">${calendarMarkup()}</div><div class="panel form-panel"><h2>Nouveau rendez-vous</h2><form id="agendaForm"><label>Titre<input name="title" required maxlength="100"></label><label>Date<input name="date" type="date" required value="${selectedDate}"></label><label>Heure<input name="time" type="time"></label><label>Note<input name="note" maxlength="250"></label><button class="action primary" type="submit">Enregistrer</button></form></div>`
  );
}
function app([name, url, description]) {
  const resolved = validUrl(url);
  if (!resolved) return "";
  const local = new URL(resolved).origin === location.origin;
  const mark = esc(name.trim().charAt(0));
  return `<a class="app panel" href="${esc(resolved)}" ${local ? "" : 'target="_blank" rel="noopener noreferrer"'}><span class="app-mark" aria-hidden="true">${local ? ico("game") : mark}</span><div><strong>${esc(name)}</strong><small>${esc(description || "Application")}</small></div></a>`;
}
function head(title, description, key = page) {
  const section = sections.find((s) => s[0] === key);
  return `<div class="page-head ${section ? "illustrated" : ""}">${section ? '<img alt="" src="' + artPath(key) + '">' : ""}<button class="back" data-go="home" aria-label="Retour à l’accueil">${ico("back")}</button><div><h1>${esc(title)}</h1><p>${esc(description)}</p></div></div>`;
}
function catalogPage(key) {
  const [, title, description] = sections.find((x) => x[0] === key);
  const entries = [
    ...catalog[key],
    ...custom
      .filter((x) => x.section === key)
      .map((x) => [x.name, x.url, "Raccourci personnel"]),
  ];
  let actions = "";
  if (key === "tools")
    actions =
      btn("Agenda", "calendar", "agenda") + btn("Raccourcis", "plus", "custom");
  if (["cinema", "live", "audio"].includes(key)) {
    actions = sections
      .filter((x) => ["cinema", "live", "audio"].includes(x[0]))
      .map(
        (x) =>
          `<button class="action" data-go="${x[0]}" aria-pressed="${key === x[0]}">${ico(x[3])}${x[1]}</button>`,
      )
      .join("");
  }
  return (
    head(title, description, key) +
    (actions ? '<div class="quick panel">' + actions + "</div>" : "") +
    '<div class="apps">' +
    entries.map(app).join("") +
    "</div>"
  );
}
function localDate(d) {
  return (
    d.getFullYear() +
    "-" +
    String(d.getMonth() + 1).padStart(2, "0") +
    "-" +
    String(d.getDate()).padStart(2, "0")
  );
}
function customPage() {
  return (
    head("Mes applications", "Ajoute tes services et retrouve tes raccourcis") +
    '<div class="panel form-panel"><form id="customForm"><label>Nom<input name="name" required maxlength="60"></label><label>Adresse HTTPS<input name="url" type="url" required placeholder="https://..."></label><label>Rubrique<select name="section">' +
    sections
      .filter((x) => catalog[x[0]])
      .map((x) => '<option value="' + x[0] + '">' + x[1] + "</option>")
      .join("") +
    '</select></label><button class="action primary" type="submit">Ajouter</button></form></div><h3 class="section-label">Raccourcis personnels</h3>' +
    (custom.length
      ? custom
          .map(
            (x, i) =>
              '<div class="panel list-row"><div><strong>' +
              esc(x.name) +
              '</strong><div class="sub">' +
              esc(x.section) +
              " · " +
              esc(x.url) +
              '</div></div><button class="action" data-delete-custom="' +
              i +
              '">Supprimer</button></div>',
          )
          .join("")
      : '<div class="notice panel">Aucun raccourci personnalisé.</div>')
  );
}
const cyberDash = catalog.tools.find(([name]) => name === "CyberDash");
catalog.cinema.push(
  cyberDash,
  catalog.tools.find(([name]) => name === "Tescast"),
);
catalog.arcade.unshift(
  ["Console NES", "./retro/", "Jeu inclus · Importer une ROM"],
  cyberDash,
);
catalog.arcade.push(
  ["Akinator", "https://www.akinator.com/", "Devinettes"],
  ["skribbl.io", "https://skribbl.io/", "Dessiner et deviner"],
);
catalog.tools.push(
  ["Arts & Culture", "https://artsandculture.google.com/play", "Découvertes"],
  ["Numerama", "https://www.numerama.com/", "Technologie"],
  ["Les Numériques", "https://www.lesnumeriques.com/", "Tests et actualités"],
  ["Bored Button", "https://www.boredbutton.com/", "Découverte aléatoire"],
  ["Curious Crow", "https://curiouscrow.vercel.app/", "Curiosités"],
  ["Bored.com", "https://www.bored.com/", "Découvertes"],
  ["Tesla Full Screen", "https://teslafullscreen.com/", "Plein écran"],
  ["Fullify", "https://fullify.app/", "Plein écran"],
  ["InCarWeb", "https://incarweb.app/?lang=fr_FR", "Portail Tesla"],
);
const dock = [
  ["home", "Accueil", "home"],
  ["cockpit", "Conduite", "car"],
  ["cinema", "Médias", "film"],
  ["arcade", "Arcade", "game"],
  ["connect", "Connect", "send"],
  ["tools", "Outils", "grid"],
];
function render() {
  let k = page;
  $("#main").innerHTML =
    k === "home"
      ? home()
      : k === "cockpit"
        ? cockpit()
        : k === "weather"
          ? weatherPage()
          : k === "rear"
            ? rear()
            : k === "agenda"
              ? agenda()
              : k === "custom"
                ? customPage()
                : catalog[k]
                  ? catalogPage(k)
                  : home();
  let active = ["live", "audio", "rear"].includes(k)
    ? "cinema"
    : ["agenda", "custom"].includes(k)
      ? "tools"
      : k === "weather"
        ? "cockpit"
        : k;
  $("#dock").innerHTML = dock
    .map(
      (x) =>
        '<button data-go="' +
        x[0] +
        '" class="' +
        (active === x[0] ? "active" : "") +
        '" ' +
        (active === x[0] ? 'aria-current="page"' : "") +
        ">" +
        ico(x[2]) +
        x[1] +
        "</button>",
    )
    .join("");
  updateData();
}
function go(k) {
  if (
    ![
      "home",
      "cockpit",
      "rear",
      "agenda",
      "custom",
      "weather",
      ...Object.keys(catalog),
    ].includes(k)
  )
    k = "home";
  page = k;
  if (location.hash.slice(1) !== k) location.hash = k;
  render();
  scrollTo(0, 0);
}
let toastTimer;
function toast(s) {
  $("#toast").textContent = s;
  $("#toast").classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.add("hidden"), 4000);
}
let forecast = null,
  pendingWeather = null,
  weatherStatus = "Activer la localisation";
let weatherRequest = 0,
  fixSession = 0;
function drawNightMap() {
  const box = document.querySelector(".night-map");
  if (!box) return;
  const layer = box.querySelector(".map-tiles");
  const zoom = gps ? 15 : 5,
    count = 2 ** zoom;
  const lat =
    (Math.max(-85, Math.min(85, gps?.latitude ?? 46.6)) * Math.PI) / 180;
  const x = (((gps?.longitude ?? 2.4) + 180) / 360) * count;
  const y = ((1 - Math.asinh(Math.tan(lat)) / Math.PI) / 2) * count;
  const col = Math.floor(x),
    row = Math.floor(y);
  const radius = Math.ceil(box.clientWidth / 512) + 1;
  const key = [zoom, col, row, radius].join("/");
  if (layer.dataset.key !== key) {
    layer.dataset.key = key;
    layer.replaceChildren();
    for (let i = -radius; i <= radius; i++)
      for (let j = -1; j <= 1; j++) {
        if (row + j < 0 || row + j >= count) continue;
        const tile = new Image();
        tile.alt = "";
        tile.style.left = i * 256 + "px";
        tile.style.top = j * 256 + "px";
        tile.onerror = () => {
          if (tile.isConnected)
            box.querySelector(".map-status").textContent =
              "Fond de carte indisponible";
        };
        tile.src =
          "https://basemaps.cartocdn.com/dark_all/" +
          zoom +
          "/" +
          ((col + i + count) % count) +
          "/" +
          (row + j) +
          ".png";
        layer.append(tile);
      }
    box.querySelector(".map-status").textContent = gps
      ? "Position GPS"
      : "Aperçu · activer le GPS";
  }
  layer.style.transform =
    "translate(" + -(x - col) * 256 + "px," + -(y - row) * 256 + "px)";
  box.classList.toggle("located", Boolean(gps));
}
window.addEventListener("resize", drawNightMap);
function updateData() {
  drawNightMap();
  const set = (selector, text) =>
    document
      .querySelectorAll(selector)
      .forEach((el) => (el.textContent = text));
  set("[data-speed]", speed === null ? "—" : Math.round(speed));
  set("[data-gps]", gpsNote);
  set(
    "[data-toggle-gps]",
    watch === null ? "Activer le GPS" : "Arrêter le GPS",
  );
  const needle = document.querySelector("#needle");
  if (needle) {
    needle.setAttribute("visibility", speed === null ? "hidden" : "visible");
    needle.setAttribute(
      "transform",
      "rotate(" +
        (-225 + (Math.min(speed ?? 0, 220) * 270) / 220) +
        " 160 153)",
    );
  }
  const code = wx?.weather_code;
  const desc =
    code === 0
      ? "Ciel dégagé"
      : code === 1
        ? "Peu nuageux"
        : code === 2
          ? "Éclaircies"
          : code === 3
            ? "Couvert"
            : code <= 48
              ? "Brouillard"
              : code <= 57
                ? "Bruine"
                : (code >= 71 && code <= 77) || (code >= 85 && code <= 86)
                  ? "Neige"
                  : code >= 95
                    ? "Orage"
                    : "Pluie";
  set("[data-weather]", wx ? desc : weatherStatus);
  set("[data-temp]", wx ? Math.round(wx.temperature_2m) + "°" : "—°");
  const range = forecast?.daily;
  set(
    "[data-wrange]",
    range
      ? "Max. " +
          Math.round(range.temperature_2m_max[0]) +
          "° · Min. " +
          Math.round(range.temperature_2m_min[0]) +
          "°"
      : "Prévisions du jour",
  );
  document.querySelectorAll("[data-wglyph]").forEach((el) => {
    if (!wx || code === 3 || desc === "Brouillard") {
      el.innerHTML = ico("cloud");
      return;
    }
    el.textContent =
      code === 0
        ? "☀"
        : code <= 2
          ? "🌤"
          : desc === "Neige"
            ? "❄"
            : desc === "Orage"
              ? "ϟ"
              : "🌧";
  });
  const details = document.querySelector("[data-forecast]");
  if (details && wx) {
    const values = [
      ["Ressenti", wx.apparent_temperature, "°"],
      ["Vent", wx.wind_speed_10m, " km/h"],
      ["Précipitations", wx.precipitation, " mm"],
    ];
    const start = forecast.hourly?.time.findIndex((t) => t >= wx.time) ?? -1;
    const hours = start < 0 ? [] : forecast.hourly.time.slice(start, start + 6);
    details.innerHTML =
      '<div class="metrics">' +
      values
        .map(
          ([label, value, unit]) =>
            `<div class="panel"><small>${label}</small><b>${Number.isFinite(value) ? value + unit : "—"}</b></div>`,
        )
        .join("") +
      "</div>" +
      (hours.length
        ? '<h2>Prochaines heures</h2><div class="hours">' +
          hours
            .map(
              (t, i) =>
                `<div class="panel"><small>${esc(t.slice(11, 16))}</small><b>${Math.round(forecast.hourly.temperature_2m[start + i])}°</b></div>`,
            )
            .join("") +
          "</div>"
        : "");
  }
}
async function weather(lat, lon, force = false) {
  if (pendingWeather || (!force && Date.now() - lastWx < 300000)) return;
  const id = ++weatherRequest;
  pendingWeather = id;
  weatherStatus = "Chargement de la météo…";
  updateData();
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current:
      "temperature_2m,apparent_temperature,weather_code,wind_speed_10m,precipitation",
    daily: "temperature_2m_min,temperature_2m_max",
    hourly: "temperature_2m",
    timezone: "auto",
    forecast_days: "2",
  });
  try {
    const response = await fetch(
      "https://api.open-meteo.com/v1/forecast?" + params,
    );
    if (!response.ok) throw Error();
    const data = await response.json();
    if (!Number.isFinite(data.current?.temperature_2m)) throw Error();
    if (id !== weatherRequest) return;
    forecast = data;
    wx = data.current;
    lastWx = Date.now();
  } catch {
    if (id !== weatherRequest) return;
    forecast = null;
    wx = null;
    weatherStatus = "Météo indisponible";
    lastWx = Date.now() - 240000;
  } finally {
    if (pendingWeather === id) pendingWeather = null;
    updateData();
  }
}
function startGPS() {
  if (!navigator.geolocation) {
    weatherStatus = gpsNote = "GPS indisponible";
    updateData();
    return;
  }
  if (watch !== null) {
    if (gps) weather(gps.latitude, gps.longitude, true);
    return;
  }
  const session = ++fixSession;
  weatherStatus = gpsNote = "Recherche GPS…";
  watch = navigator.geolocation.watchPosition(
    (pos) => {
      if (session !== fixSession) return;
      gps = pos.coords;
      speed =
        Number.isFinite(gps.speed) && gps.speed >= 0 ? gps.speed * 3.6 : null;
      gpsNote = "GPS · précision ±" + Math.round(gps.accuracy) + " m";
      updateData();
      weather(gps.latitude, gps.longitude);
    },
    (err) => {
      if (session !== fixSession) return;
      stopGPS();
      weatherStatus = gpsNote =
        err.code === 1 ? "Localisation refusée" : "Position indisponible";
      updateData();
    },
    { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 },
  );
  updateData();
}
function stopGPS() {
  ++fixSession;
  ++weatherRequest;
  pendingWeather = null;
  if (watch !== null) navigator.geolocation.clearWatch(watch);
  watch = null;
  gps = null;
  speed = null;
  gpsNote = "GPS arrêté";
  if (!wx) weatherStatus = "Activer la localisation";
  updateData();
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.month) {
    const d = new Date(calendarMonth + "-01T12:00:00");
    d.setMonth(d.getMonth() + Number(b.dataset.month));
    calendarMonth = localDate(d).slice(0, 7);
    drawCalendar();
  }
  if (b.dataset.day) {
    selectedDate = b.dataset.day;
    calendarMonth = selectedDate.slice(0, 7);
    drawCalendar();
    document.querySelector("#agendaForm [name=date]").value = selectedDate;
  }
  if (b.hasAttribute("data-toggle-gps")) {
    if (watch === null) startGPS();
    else stopGPS();
  }
  if (b.dataset.go) go(b.dataset.go);
  if (b.hasAttribute("data-gps-start")) startGPS();
  if (b.hasAttribute("data-delete-custom")) {
    const remaining = custom.filter(
      (_, i) => i !== Number(b.dataset.deleteCustom),
    );
    if (save(customKey, remaining)) {
      custom = remaining;
      render();
    } else toast("Stockage indisponible");
  }
  if (b.hasAttribute("data-delete-event")) {
    if (
      save(
        agendaKey,
        events().filter((x) => String(x.id) !== b.dataset.deleteEvent),
      )
    )
      render();
    else toast("Stockage indisponible");
  }
});
document.addEventListener("submit", (e) => {
  if (!["agendaForm", "customForm"].includes(e.target.id)) return;
  e.preventDefault();
  let f = Object.fromEntries(new FormData(e.target));
  if (e.target.id === "agendaForm") {
    let a = events();
    selectedDate = f.date;
    calendarMonth = f.date.slice(0, 7);
    a.push({ ...f, id: Date.now().toString(36) });
    if (!save(agendaKey, a)) {
      toast("Stockage indisponible");
      return;
    }
  } else {
    let u = validUrl(f.url);
    if (!u || !u.startsWith("https://")) {
      toast("Adresse HTTPS nécessaire");
      return;
    }
    custom.push({ name: f.name.trim(), url: u, section: f.section });
    if (!save(customKey, custom)) {
      custom.pop();
      toast("Stockage indisponible");
      return;
    }
  }
  render();
  toast("Enregistré");
});
let shownMinute = "";
function clock() {
  let d = new Date();
  const minute = d.toTimeString().slice(0, 5);
  if (page === "home" && shownMinute && shownMinute !== minute) render();
  shownMinute = minute;
  $("#clock").textContent = d.toLocaleTimeString("fr-FR", {
    hour: "2-digit",
    minute: "2-digit",
  });
  $("#date").textContent = d.toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "long",
  });
  $("#online").textContent = navigator.onLine ? "En ligne" : "Hors ligne";
  $("#onlineDot").classList.toggle("on", navigator.onLine);
}
window.addEventListener("hashchange", () => {
  let k = location.hash.slice(1);
  if (k !== page) go(k);
});
window.addEventListener("online", clock);
window.addEventListener("offline", clock);
clock();
setInterval(clock, 1000);
go(location.hash.slice(1) || "home");

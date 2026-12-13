export async function onRequestGet({ params, env }) {
const id = params.id;
const key = env.RAWG_API_KEY;

if (!key || !/^\d+$/.test(id)) {
return new Response("Spiel nicht gefunden.", { status: 404 });
}

try {
const response = await fetch(
`https://api.rawg.io/api/games/${id}?key=${encodeURIComponent(key)}`
);

```
if (!response.ok) {
  return new Response("Spiel nicht gefunden.", { status: 404 });
}

const game = await response.json();

const escapeHTML = value =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

const title = `${game.name} – Infos, Trailer und Gameplay | GameDiscovery`;

const description = (
  game.description_raw ||
  `Entdecke ${game.name} bei GameDiscovery. Informationen, Bewertungen, Plattformen und mehr.`
).replace(/\s+/g, " ").slice(0, 155);

const image = game.background_image || "";
const genres = (game.genres || []).map(x => x.name).join(", ");

const platforms = (game.platforms || [])
  .map(x => x.platform?.name)
  .filter(Boolean)
  .join(", ");

const html = `<!doctype html>
```

\<html lang="de">
\<head>
\<meta charset="utf-8">
\<meta name="viewport" content="width=device-width,initial-scale=1">

\<title>${escapeHTML(title)}\</title>
\<meta name="description" content="${escapeHTML(description)}">

\<link rel="canonical" href="[https://gamediscovery.pages.dev/games/${id](https://gamediscovery.pages.dev/games/${id)}">
\<link rel="icon" href="/favicon-48.png">

\<meta property="og\:type" content="website"> \<meta property="og\:title" content="${escapeHTML(title)}"> \<meta property="og\:description" content="${escapeHTML(description)}"> \<meta property="og\:image" content="${escapeHTML(image)}">

\<style> body {   margin: 0;   background: #0b0b12;   color: #fff;   font-family: Arial, sans-serif; } header {   padding: 22px 6%;   background: #151521; } header a {   color: #a78bfa;   text-decoration: none;   font-weight: bold; } main {   max-width: 1000px;   margin: 35px auto;   padding: 20px; } img {   width: 100%;   max-height: 480px;   object-fit: cover;   border-radius: 16px; } h1 {   font-size: 36px; } p {   line-height: 1.7;   color: #c9c9d5; } .info {   color: #a78bfa;   line-height: 2; } \</style>

\</head> \<body>

\<header>
\<a href="/">🎮 GameDiscovery\</a>
\</header>

\<main>
${image ? \`\<img src="${escapeHTML(image)}" alt="${escapeHTML(game.name)}">\` : ""}

\<h1>${escapeHTML(game.name)}\</h1>

\<div class="info">
★ ${escapeHTML(game.rating || "–")} |
Erscheinungsdatum: ${escapeHTML(game.released || "Unbekannt")}\<br>
Genre: ${escapeHTML(genres || "Unbekannt")}\<br>
Plattformen: ${escapeHTML(platforms || "Unbekannt")}
\</div>

\<h2>Über das Spiel\</h2> \<p>${escapeHTML(game.description_raw || "Weitere Informationen folgen.")}\</p>

\<p> \<a href="[https://rawg.io/games/${encodeURIComponent(game.slug)](https://rawg.io/games/${encodeURIComponent\(game.slug\))}" style="color:#a78bfa" rel="noopener"> Weitere Informationen auf RAWG ↗ \</a> \</p>

\</main> \</body> \</html>\`;

```
return new Response(html, {
  headers: {
    "Content-Type": "text/html; charset=UTF-8",
    "Cache-Control": "public, max-age=900"
  }
});
```

} catch {
return new Response("Das Spiel konnte momentan nicht geladen werden.", {
status: 502
});
}
}

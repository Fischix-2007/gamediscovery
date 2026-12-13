export async function onRequestGet({ params, env }) {
  const id = params.id;
  const key = env.RAWG_API_KEY;

  if (!key || !/^\d+$/.test(id)) {
    return new Response("Spiel nicht gefunden.", { status: 404 });
  }

  try {
    const response = await fetch(
      "https://api.rawg.io/api/games/" +
      id +
      "?key=" +
      encodeURIComponent(key)
    );

    if (!response.ok) {
      return new Response("Spiel nicht gefunden.", { status: 404 });
    }

    const game = await response.json();

    const escapeHTML = function(value) {
      return String(value || "").replace(/[&<>"']/g, function(char) {
        const replacements = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        };
        return replacements[char];
      });
    };

    const title = escapeHTML(game.name) +
      " – Infos, Trailer und Gameplay | GameDiscovery";

    const description = escapeHTML(
      (game.description_raw || "Entdecke dieses Spiel bei GameDiscovery.")
        .replace(/\s+/g, " ")
        .slice(0, 155)
    );

    const image = escapeHTML(game.background_image || "");
    const genres = escapeHTML(
      (game.genres || []).map(function(x) {
        return x.name;
      }).join(", ")
    );

    const platforms = escapeHTML(
      (game.platforms || []).map(function(x) {
        return x.platform ? x.platform.name : "";
      }).filter(Boolean).join(", ")
    );

    const html = [
      "<!doctype html>",
      '<html lang="de">',
      "<head>",
      '<meta charset="utf-8">',
      '<meta name="viewport" content="width=device-width,initial-scale=1">',
      "<title>" + title + "</title>",
      '<meta name="description" content="' + description + '">',
      '<link rel="canonical" href="https://gamediscovery.pages.dev/games/' + id + '">',
      '<meta property="og:title" content="' + title + '">',
      '<meta property="og:description" content="' + description + '">',
      '<meta property="og:image" content="' + image + '">',
      "<style>",
      "body{margin:0;background:#0b0b12;color:white;font-family:Arial,sans-serif}",
      "header{padding:22px 6%;background:#151521}",
      "header a{color:#a78bfa;text-decoration:none;font-weight:bold}",
      "main{max-width:1000px;margin:35px auto;padding:20px}",
      "img{width:100%;max-height:480px;object-fit:cover;border-radius:16px}",
      "p{line-height:1.7;color:#c9c9d5}",
      ".info{color:#a78bfa;line-height:2}",
      "</style>",
      "</head>",
      "<body>",
      '<header><a href="/">GameDiscovery</a></header>',
      "<main>",
      image ? '<img src="' + image + '" alt="' + escapeHTML(game.name) + '">' : "",
      "<h1>" + escapeHTML(game.name) + "</h1>",
      '<div class="info">',
      "Bewertung: " + escapeHTML(game.rating || "–") + "<br>",
      "Erscheinungsdatum: " + escapeHTML(game.released || "Unbekannt") + "<br>",
      "Genre: " + genres + "<br>",
      "Plattformen: " + platforms,
      "</div>",
      "<h2>Über das Spiel</h2>",
      "<p>" + escapeHTML(game.description_raw || "Weitere Informationen folgen.") + "</p>",
      '<p><a style="color:#a78bfa" href="https://rawg.io/games/' +
        encodeURIComponent(game.slug) +
        '">Weitere Informationen auf RAWG</a></p>',
      "</main>",
      "</body>",
      "</html>"
    ].join("\n");

    return new Response(html, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8",
        "Cache-Control": "public, max-age=900"
      }
    });

  } catch (error) {
    return new Response("Das Spiel konnte momentan nicht geladen werden.", {
      status: 502
    });
  }
}

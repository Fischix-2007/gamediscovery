export async function onRequestGet({ request, env }) {
  const key = env.RAWG_API_KEY;
  if (!key) return Response.json({ error: "RAWG_API_KEY fehlt in den Cloudflare-Umgebungsvariablen." }, { status: 503 });
  const incoming = new URL(request.url);
  const id = incoming.searchParams.get("id");
  let endpoint;
  if (id) {
    endpoint = `https://api.rawg.io/api/games/${encodeURIComponent(id)}?key=${encodeURIComponent(key)}`;
    const movieUrl = `https://api.rawg.io/api/games/${encodeURIComponent(id)}/movies?key=${encodeURIComponent(key)}`;
    try {
      const [gameRes, movieRes] = await Promise.all([
        fetch(endpoint, { cf: { cacheTtl: 3600, cacheEverything: true } }),
        fetch(movieUrl, { cf: { cacheTtl: 3600, cacheEverything: true } })
      ]);
      if (!gameRes.ok) return Response.json({ error: `RAWG antwortet mit HTTP ${gameRes.status}.` }, { status: gameRes.status });
      const [game, movies] = await Promise.all([gameRes.json(), movieRes.ok ? movieRes.json() : { results: [] }]);
      return Response.json({ game, movies }, { headers: { "Cache-Control": "public, max-age=900" } });
    } catch { return Response.json({ error: "RAWG ist momentan nicht erreichbar." }, { status: 502 }); }
  }
  const mode = incoming.searchParams.get("mode") || "popular";
  const today = new Date().toISOString().slice(0,10);
  const future = new Date(Date.now() + 1000*60*60*24*180).toISOString().slice(0,10);
  const p = new URLSearchParams({ key, page_size: "12" });
  if (mode === "upcoming") { p.set("dates", `${today},${future}`); p.set("ordering", "released"); }
  else if (mode === "indie") { p.set("genres", "indie"); p.set("ordering", "-added"); }
  else if (mode === "top") { p.set("ordering", "-rating"); p.set("metacritic", "75,100"); }
  else if (mode === "free") { p.set("tags", "free-to-play"); p.set("ordering", "-added"); }
  else p.set("ordering", "-added");
  const search = incoming.searchParams.get("search");
  const platform = incoming.searchParams.get("platform");
  const genre = incoming.searchParams.get("genre");
  if (search) p.set("search", search);
  if (platform) p.set("platforms", platform);
  if (genre) p.set("genres", genre);
  try {
    const response = await fetch(`https://api.rawg.io/api/games?${p}`, { cf: { cacheTtl: 900, cacheEverything: true } });
    if (!response.ok) return Response.json({ error: `RAWG antwortet mit HTTP ${response.status}.` }, { status: response.status });
    const data = await response.json();
    return Response.json(data, { headers: { "Cache-Control": "public, max-age=600" } });
  } catch { return Response.json({ error: "RAWG ist momentan nicht erreichbar." }, { status: 502 }); }
}
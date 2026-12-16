export default async function handler(req, res) {
  const query = typeof req.query.query === 'string' ? req.query.query.trim() : '';
  const page = Number(req.query.page ?? 1);
  if (req.method !== 'GET') return res.status(405).json({ message: 'Method not allowed' });
  if (!query || query.length > 200 || !Number.isInteger(page) || page < 1 || page > 500) return res.status(400).json({ message: 'Invalid search' });
  if (!process.env.TMDB_API_KEY) return res.status(503).json({ message: 'Movie search is unavailable' });
  const url = new URL('https://api.themoviedb.org/3/search/movie');
  url.search = new URLSearchParams({ query, page: String(page), api_key: process.env.TMDB_API_KEY });
  try {
    const upstream = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!upstream.ok) return res.status(502).json({ message: 'Movie service unavailable' });
    res.setHeader('Cache-Control', 'public, s-maxage=300');
    return res.status(200).json(await upstream.json());
  } catch { return res.status(502).json({ message: 'Movie service unavailable' }); }
}

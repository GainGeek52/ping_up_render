// Simple in-memory log (resets on cold start — fine for status display)
// For persistent history, swap this with a KV store like Vercel KV or Upstash

const RENDER_URL = "https://agentic-product-backend.onrender.com/";

export default async function handler(req, res) {
  try {
    // Do a live ping and return status
    const start = Date.now();
    const response = await fetch(RENDER_URL, {
      method: "GET",
      headers: { "User-Agent": "Vercel-KeepAlive-Status/1.0" },
      signal: AbortSignal.timeout(20000),
    });
    const elapsed = Date.now() - start;

    return res.status(200).json({
      online: response.status < 500,
      httpStatus: response.status,
      responseTimeMs: elapsed,
      renderUrl: RENDER_URL,
      checkedAt: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(200).json({
      online: false,
      httpStatus: null,
      responseTimeMs: null,
      renderUrl: RENDER_URL,
      error: error.message,
      checkedAt: new Date().toISOString(),
    });
  }
}

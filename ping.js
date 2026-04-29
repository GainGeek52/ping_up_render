const RENDER_URL = "https://agentic-product-backend.onrender.com/";

export default async function handler(req, res) {
  // Allow manual pings via GET, and cron via GET too
  const start = Date.now();

  try {
    const response = await fetch(RENDER_URL, {
      method: "GET",
      headers: {
        "User-Agent": "Vercel-KeepAlive-Pinger/1.0",
      },
      signal: AbortSignal.timeout(20000), // 20s timeout
    });

    const elapsed = Date.now() - start;

    const result = {
      success: true,
      status: response.status,
      statusText: response.statusText,
      responseTimeMs: elapsed,
      pingedUrl: RENDER_URL,
      timestamp: new Date().toISOString(),
    };

    console.log(`[PING SUCCESS] ${RENDER_URL} → ${response.status} in ${elapsed}ms`);
    return res.status(200).json(result);
  } catch (error) {
    const elapsed = Date.now() - start;
    const result = {
      success: false,
      error: error.message,
      responseTimeMs: elapsed,
      pingedUrl: RENDER_URL,
      timestamp: new Date().toISOString(),
    };

    console.error(`[PING FAILED] ${RENDER_URL} → ${error.message}`);
    return res.status(500).json(result);
  }
}

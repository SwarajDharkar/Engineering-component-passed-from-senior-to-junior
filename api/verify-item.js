// Vercel serverless function: checks that a listing photo matches the item name.
// Needs the ANTHROPIC_API_KEY environment variable set in Vercel.
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  const { name, image } = req.body || {};
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(image || "");
  if (!name || name.length > 60 || !m) return res.status(400).json({ error: "Bad request" });
  try {
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: "claude-haiku-5-5",
        max_tokens: 200,
        messages: [{ role: "user", content: [
          { type: "image", source: { type: "base64", media_type: m[1], data: m[2] } },
          { type: "text", text: `A student is listing an item for sale called "${name}". Does the photo plausibly show that kind of item? Reply with ONLY JSON: {"matches": true|false, "confidence": 0-1, "explanation": "one short sentence"}` }
        ] }]
      })
    });
    if (!r.ok) return res.status(502).json({ error: "AI unavailable" });
    const data = await r.json();
    const text = (data.content || []).map(c => c.text || "").join("").replace(/```json|```/g, "").trim();
    return res.status(200).json(JSON.parse(text));
  } catch (e) {
    return res.status(502).json({ error: "AI check failed" });
  }
};

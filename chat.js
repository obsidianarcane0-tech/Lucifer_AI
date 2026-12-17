// Netlify serverless function: API key stays on the server, never in browser code.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  try {
    const { message, history = [] } = JSON.parse(event.body || "{}");
    if (typeof message !== "string" || !message.trim() || message.length > 4000) {
      return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Please send a message under 4000 characters." }) };
    }
    const key = process.env.OPENAI_API_KEY;
    if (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) {
      return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "OPENAI_API_KEY is not configured in Netlify environment variables." }) };
    }
    const safeHistory = Array.isArray(history) ? history.slice(-8).filter(x =>
      x && ["user", "assistant"].includes(x.role) && typeof x.content === "string"
    ) : [];
    const input = [
      { role: "system", content: "You are LUCIFER, a helpful, friendly personal AI assistant. Reply in the same language as the user, especially Hindi or English. Be clear and concise. Never claim you performed phone actions unless the app actually did them." },
      ...safeHistory,
      { role: "user", content: message.trim() }
    ];if (message.toLowerCase().includes ('whatsapp')) {

More

window.location.href = 'intent://send/#Intent;scheme=smsto;package=com .whatsapp;end'; }
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gpt-4.1-mini", input, max_output_tokens: 500 })
    });
    const data = await upstream.json();
    if (!upstream.ok) {
      return { statusCode: upstream.status, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: data.error?.message || "OpenAI API request failed." }) };
    }
    const reply = data.output?.flatMap(item => item.content || []).filter(c => c.type === "output_text").map(c => c.text).join("\n") || "I could not generate a text response.";
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reply }) };
  } catch (err) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Server error. Check Netlify function logs." }) };
  }
};

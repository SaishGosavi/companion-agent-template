/**
 * Optional Groq LLM for RCA and open-ended Q&A.
 * Set GROQ_API_KEY in .env to enable. Fallback to canned data on error or missing key.
 */

async function getRCA(alertType, metricSnapshot) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  try {
    const groq = require('groq-sdk');
    const client = new groq.Groq({ apiKey: key });
    const response = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are Companion Agent for an insurance customer service manager. Reply in 2-3 sentences only.',
        },
        {
          role: 'user',
          content: `Alert type: ${alertType}. Metric: ${JSON.stringify(metricSnapshot)}. In 2-3 sentences, explain a plausible root cause.`,
        },
      ],
      max_tokens: 150,
    });
    const text = response.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch (_) {
    return null;
  }
}

async function answerWithGroq(userMessage, context = '') {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  try {
    const groq = require('groq-sdk');
    const client = new groq.Groq({ apiKey: key });
    const response = await client.chat.completions.create({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: `You are Companion Agent for an insurance customer service manager. ${context}. Reply concisely.`,
        },
        { role: 'user', content: userMessage },
      ],
      max_tokens: 200,
    });
    const text = response.choices?.[0]?.message?.content?.trim();
    return text || null;
  } catch (err) {
    console.error('[Companion Agent] Groq error:', err.message || err);
    return null;
  }
}

module.exports = {
  getRCA,
  answerWithGroq,
};

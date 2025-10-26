const OPENAI_API_KEY = process.env.OPENAI_API_KEY
export default async function handler(req, res) {
  const { prompt, tone, email } = req.body
  if (!email) return res.status(400).json({ error: 'Usuario no autenticado' })
  const payload = {
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: `Eres un asistente que genera textos con tono ${tone}.` },
      { role: 'user', content: prompt }
    ],
    max_tokens: 400, temperature: 0.8
  }
  const r = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${OPENAI_API_KEY}` },
    body: JSON.stringify(payload)
  })
  const data = await r.json()
  res.status(200).json({ text: data.choices?.[0]?.message?.content || 'Error' })
}
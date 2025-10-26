let userCredits = {}
export default function handler(req, res) {
  const { email } = req.query
  if (!email) return res.status(400).json({ error: 'Email requerido' })
  if (!userCredits[email]) userCredits[email] = 5
  if (req.method === 'GET') return res.status(200).json({ credits: userCredits[email] })
  if (req.method === 'POST') {
    userCredits[email] = Math.max(0, userCredits[email] - 1)
    return res.status(200).json({ credits: userCredits[email] })
  }
}
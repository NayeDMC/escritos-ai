import { useState } from 'react'
import { useSession } from 'next-auth/react'
export default function TextGenerator() {
  const { data: session } = useSession()
  const [prompt, setPrompt] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const generate = async () => {
    if (!session) return alert('Inicia sesión para usar la IA.')
    setLoading(true)
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ prompt, email: session.user.email, tone: 'neutral' })
    })
    const data = await res.json()
    setResult(data.text || data.error)
    setLoading(false)
  }
  return (
    <div className='max-w-2xl w-full bg-white p-6 rounded shadow'>
      <textarea className='w-full border rounded p-2 mb-4' value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder='Escribe tu idea...'/>
      <button onClick={generate} className='bg-blue-600 text-white px-4 py-2 rounded' disabled={loading}>
        {loading ? 'Generando...' : 'Generar'}
      </button>
      {result && <div className='mt-4 p-3 border rounded bg-gray-50 whitespace-pre-wrap'>{result}</div>}
    </div>
  )
}
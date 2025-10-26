import { signIn, signOut, useSession } from 'next-auth/react'
export default function Header() {
  const { data: session } = useSession()
  return (
    <header className='p-4 flex justify-between items-center bg-white shadow'>
      <h1 className='text-2xl font-bold text-blue-600'>Escritos.AI</h1>
      {session ? (
        <div className='flex items-center gap-3'>
          <span>{session.user.email}</span>
          <button onClick={() => signOut()} className='border px-3 py-1 rounded'>Salir</button>
        </div>
      ) : (
        <button onClick={() => signIn('google')} className='bg-blue-600 text-white px-3 py-1 rounded'>Entrar con Google</button>
      )}
    </header>
  )
}
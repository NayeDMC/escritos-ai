import Head from 'next/head'
import Header from '../components/Header'
import TextGenerator from '../components/TextGenerator'

export default function Home() {
  return (
    <>
      <Head><title>Escritos.AI</title></Head>
      <Header />
      <main className='min-h-screen p-6 flex justify-center items-center'>
        <TextGenerator />
      </main>
    </>
  )
}
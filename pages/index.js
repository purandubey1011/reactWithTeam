import Head from 'next/head'
import { useState } from 'react'
import Gallery from '@/components/Gallery'

export default function Home() {
  const [isShow, setIsShow] = useState(false)

  return (
    <>
      <Head>
        <title>React Hooks Practice</title>
      </Head>
      <div className='container mt-5 p-5 bg-light'>
        <button onClick={() => setIsShow(!isShow)} className='btn btn-dark mb-3'>
          {isShow ? 'Hide' : 'Show'}
        </button>
        {isShow && <Gallery />}
      </div>
    </>
  )
}

import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>Hello — Next.js on Vercel</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main style={{fontFamily: 'system-ui, -apple-system, Roboto, sans-serif', padding: 40}}>
        <h1>Hello</h1>
        <p>This is a minimal Next.js app ready to deploy to Vercel.</p>
        <p>
          Try the example API route: <a href="/api/hello">/api/hello</a>
        </p>
      </main>
    </>
  )
}

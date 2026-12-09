import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold text-white">Page not found</h1>
      <Link href="/" className="btn-primary">Go to Plant Check</Link>
    </main>
  )
}

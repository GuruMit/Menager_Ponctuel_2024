import Link from "next/link"

export default function Home() {
  return (
    <main className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Home Service Management</h1>
      <p className="mb-8">Manage your home services with ease</p>
      <Link href="/dashboard" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Go to Dashboard
      </Link>
    </main>
  )
}

import Link from 'next/link'
export default function Home(){return (<main className="p-8">
  <h1 className="text-3xl font-bold">Personal Finance Tracker</h1>
  <p className="mt-4">Welcome demo app.</p>
  <Link href="/dashboard">Dashboard</Link>
</main>)}

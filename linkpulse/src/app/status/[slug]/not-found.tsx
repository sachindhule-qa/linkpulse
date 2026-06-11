import Link from 'next/link'

export default function StatusNotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
      <h1 className="text-2xl font-bold text-gray-900">Status page not found</h1>
      <p className="mt-2 text-gray-500">This monitor does not exist or has been removed.</p>
      <Link
        href="/"
        className="mt-6 text-primary hover:underline"
      >
        Go to LinkPulse →
      </Link>
    </div>
  )
}

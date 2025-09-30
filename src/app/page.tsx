import React from 'react'

export default function Page() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-rose-50 to-yellow-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="text-xl font-bold text-rose-600">Project 2</div>
        <div className="hidden md:flex gap-4">
          <a className="text-rose-500">Home</a>
          <a className="text-rose-500">Contact</a>
        </div>
      </nav>

      <header className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-3xl font-bold text-rose-700">Bright Split Layout</h1>
          <p className="mt-3 text-gray-700">Left text, right illustration — simple and colorful.</p>
          <button className="mt-4 px-4 py-2 rounded bg-rose-600 text-white">Learn More</button>
        </div>
        <div className="h-48 rounded-lg bg-rose-200 flex items-center justify-center">Illustration</div>
      </header>
    </main>
  )
}

"use client"

import { useState } from "react"

export default function Home() {
  const [url, setUrl] = useState("")
  const [data, setData] = useState<any>(null)

  async function fetchAnalytics() {
    const res = await fetch("http://localhost:3000/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    })

    const json = await res.json()
    setData(json)
  }

  return (
    <div className="min-h-screen p-10 bg-black text-white">
      <h1 className="text-3xl font-bold">Paste any profile link</h1>

      <div className="mt-6 flex gap-3">
        <input
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="https://instagram.com/user..."
          className="px-4 py-2 rounded bg-neutral-800 border border-neutral-700 w-[400px]"
        />
        <button
          onClick={fetchAnalytics}
          className="px-4 py-2 bg-blue-600 rounded"
        >
          Analyze
        </button>
      </div>

      {data && (
        <pre className="bg-neutral-900 p-6 mt-8 rounded">
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  )
}

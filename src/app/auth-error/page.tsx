"use client"

import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

function ErrorContent() {
  const params = useSearchParams()
  const error = params.get("error")

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 px-4">
      <div className="bg-gray-900 border border-red-800 rounded-2xl p-8 max-w-md w-full text-center space-y-4">
        <h1 className="text-2xl font-bold text-red-400">Auth Error</h1>
        <p className="text-gray-300 font-mono bg-gray-800 rounded px-4 py-2">
          {error ?? "Unknown error"}
        </p>
        <p className="text-gray-500 text-sm">
          Check your terminal (dev server logs) for more details.
        </p>
        <a href="/login" className="inline-block mt-4 text-blue-400 underline text-sm">
          Back to login
        </a>
      </div>
    </div>
  )
}

export default function AuthErrorPage() {
  return (
    <Suspense>
      <ErrorContent />
    </Suspense>
  )
}

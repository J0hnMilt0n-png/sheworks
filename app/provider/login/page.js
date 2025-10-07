"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ProviderLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const router = useRouter()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role: 'provider' })
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Login failed')
        setLoading(false)
        return
      }
      if (data.token) localStorage.setItem('token', data.token)
      if (data.user) localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/provider/dashboard')
    } catch (err) {
      setError(err.message || 'Network error')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold">Provider Login</h1>
      <form className="bg-white p-6 rounded shadow mt-4" onSubmit={handleSubmit}>
        <label className="block text-sm text-slate-600">Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" className="mt-1 w-full border rounded p-2" required />
        <label className="block mt-3 text-sm text-slate-600">Password</label>
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" className="mt-1 w-full border rounded p-2" required />
        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
        <div className="mt-4">
          <button type="submit" disabled={loading} className="bg-pink-600 disabled:opacity-60 text-white px-4 py-2 rounded">{loading ? 'Logging in...' : 'Login'}</button>
          <Link href="/provider/register" className="ml-3 text-sm text-slate-600">Create account</Link>
        </div>
      </form>
    </div>
  )
}

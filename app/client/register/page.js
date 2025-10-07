"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ClientRegister(){
  const router = useRouter()
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      const res = await fetch('/api/clients', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, contact, email, password })
      })
      const data = await res.json()
      if(!res.ok){
        setError(data.error || 'Unable to create account')
        setLoading(false)
        return
      }
      // redirect to login
      router.push('/client/login')
    }catch(err){
      setError(err.message || 'Network error')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-pink-600">Client Registration</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mt-4">
        <label className="block">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full border rounded p-2" />

        <label className="block mt-3">Contact</label>
        <input value={contact} onChange={e=>setContact(e.target.value)} className="mt-1 w-full border rounded p-2" />

        <label className="block mt-3">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full border rounded p-2" />

        <label className="block mt-3">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full border rounded p-2" />

        {error && <div className="mt-3 text-red-600">{error}</div>}

        <div className="mt-4">
          <button type="submit" disabled={loading} className="bg-pink-600 disabled:opacity-60 text-white px-4 py-2 rounded">{loading ? 'Creating...' : 'Create Account'}</button>
          <Link href="/client/login" className="ml-3 text-sm text-slate-600">Already have account?</Link>
        </div>
      </form>
    </div>
  )
}

"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import categories from '../../data/categories'

export default function ProviderRegister(){
  const router = useRouter()
  const [name, setName] = useState('')
  const [location, setLocation] = useState('')
  const [bio, setBio] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedItems, setSelectedItems] = useState([])
  const [services, setServices] = useState([]) // will store { categoryId, items: [] }
  const [profilePic, setProfilePic] = useState('') // data URL
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      const res = await fetch('/api/providers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, location, bio, email, password, services, profilePic })
      })
      const data = await res.json()
      if(!res.ok){
        setError(data.error || 'Unable to create account')
        setLoading(false)
        return
      }
      router.push('/provider/login')
    }catch(err){
      setError(err.message || 'Network error')
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-pink-600">Provider Registration</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow mt-4">
        <label className="block">Name</label>
        <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full border rounded p-2" />
        <label className="block mt-3">Location</label>
        <input value={location} onChange={e=>setLocation(e.target.value)} className="mt-1 w-full border rounded p-2" />
        <label className="block mt-3">Bio</label>
        <textarea value={bio} onChange={e=>setBio(e.target.value)} className="mt-1 w-full border rounded p-2" rows={4} />

          <label className="block mt-3">Services</label>
          <div className="mt-1">
            <select value={selectedCategory} onChange={e=>{ setSelectedCategory(e.target.value); setSelectedItems([]) }} className="w-full border rounded p-2">
              <option value="">Select category</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            {selectedCategory && (
              <div className="mt-2">
                <div className="text-sm text-slate-700">Select sub-services</div>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {categories.find(c=>c.id===selectedCategory).items.map(item=> (
                    <label key={item} className="inline-flex items-center">
                      <input type="checkbox" checked={selectedItems.includes(item)} onChange={e=>{
                        if(e.target.checked) setSelectedItems(prev=>[...prev, item])
                        else setSelectedItems(prev=>prev.filter(x=>x!==item))
                      }} className="mr-2" />
                      <span className="text-sm">{item}</span>
                    </label>
                  ))}
                </div>
                <div className="mt-2">
                  <button type="button" onClick={()=>{
                    if(!selectedCategory || selectedItems.length===0) return
                    setServices(prev=>{
                      // avoid duplicates for same category
                      const others = prev.filter(s=>s.categoryId!==selectedCategory)
                      return [...others, { categoryId: selectedCategory, items: selectedItems }]
                    })
                    setSelectedCategory('')
                    setSelectedItems([])
                  }} className="bg-slate-200 px-3 py-1 rounded text-sm">Add services</button>
                </div>
              </div>
            )}
            {services.length>0 && (
              <div className="mt-3">
                <div className="text-sm text-slate-700">Selected services</div>
                <ul className="mt-2">
                  {services.map(s=>{
                    const cat = categories.find(c=>c.id===s.categoryId)
                    return (
                      <li key={s.categoryId} className="flex items-center justify-between bg-gray-50 p-2 rounded mt-1">
                        <div>
                          <div className="font-medium">{cat?.name}</div>
                          <div className="text-sm text-slate-600">{s.items.join(', ')}</div>
                        </div>
                        <div>
                          <button type="button" onClick={()=>setServices(prev=>prev.filter(x=>x.categoryId!==s.categoryId))} className="text-red-500 text-sm">Remove</button>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>

          <label className="block mt-3">Profile picture</label>
          <input type="file" accept="image/*" onChange={async e=>{
            const file = e.target.files && e.target.files[0]
            if(!file) return
            // convert to data URL
            const reader = new FileReader()
            reader.onload = () => {
              setProfilePic(reader.result)
            }
            reader.readAsDataURL(file)
          }} className="mt-1" />

        <label className="block mt-3">Email</label>
        <input value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full border rounded p-2" />

        <label className="block mt-3">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-1 w-full border rounded p-2" />

        {error && <div className="mt-3 text-red-600">{error}</div>}

        <div className="mt-4">
          <button type="submit" disabled={loading} className="bg-pink-600 disabled:opacity-60 text-white px-4 py-2 rounded">{loading ? 'Creating...' : 'Create Account'}</button>
          <Link href="/provider/login" className="ml-3 text-sm text-slate-600">Already have account?</Link>
        </div>
      </form>
    </div>
  )
}

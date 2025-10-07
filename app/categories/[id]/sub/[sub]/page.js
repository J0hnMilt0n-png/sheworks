import Link from 'next/link'
import client from '../../../../../lib/mongodb'

export default async function SubservicePage({ params }){
  const { id, sub } = params
  const decoded = decodeURIComponent(sub)

  const mongo = client
  await mongo.connect()
  const db = mongo.db()
  // search providers whose services.items includes decoded OR legacy subservices field
  const docs = await db.collection('providers').find({ $or: [ { 'services.items': decoded }, { subservices: decoded } ] }).toArray()
  const matches = docs.map(p=>({ id: p._id?.toString() || p.id, name: p.name, location: p.location }))

  return (
    <div>
      <h1 className="text-2xl font-bold">Providers for: <span className="text-pink-600">{decoded}</span></h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {matches.map(p=> (
          <Link key={p.id} href={`/provider/${p.id}`} className="block bg-white p-4 rounded shadow">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-pink-100 rounded flex items-center justify-center text-pink-600 font-bold">{p.name[0]}</div>
              <div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-sm text-slate-600">{p.location}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

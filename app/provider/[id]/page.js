import Link from 'next/link'
import client from '../../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function ProviderPage({ params }){
  const id = params.id
  const mongo = client
  await mongo.connect()
  const db = mongo.db()
  const doc = await db.collection('providers').findOne({ _id: new ObjectId(id) })
  if(!doc) return <div>Provider not found</div>

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded shadow">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 bg-pink-100 rounded-full overflow-hidden flex items-center justify-center">
            {doc.profilePic ? <img src={doc.profilePic} alt={doc.name} className="w-full h-full object-cover"/> : <div className="text-pink-600 text-3xl font-bold">{doc.name[0]}</div>}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{doc.name}</h1>
            <div className="text-sm text-slate-600">{doc.location}</div>
          </div>
        </div>
        <p className="mt-4 text-slate-700">{doc.bio}</p>
        <div className="mt-4 flex gap-3">
          <Link href={`/booking/${id}`} className="bg-pink-600 text-white px-4 py-2 rounded">Book Service</Link>
          <Link href={`/chat/${id}`} className="border border-pink-600 text-pink-600 px-4 py-2 rounded">Chat</Link>
        </div>
      </div>

      {doc.services && doc.services.length>0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3">Services offered</h2>
          <div className="grid grid-cols-1 gap-3">
            {doc.services.map((s,idx)=> (
              <div key={idx} className="bg-white p-3 rounded shadow">
                <div className="font-medium">{s.categoryId}</div>
                <div className="text-sm text-slate-600">{s.items.join(', ')}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {doc.portfolio && doc.portfolio.length>0 && (
        <section>
          <h2 className="text-xl font-semibold mb-3">Portfolio</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {doc.portfolio.map((it,idx)=> (
              <div key={idx} className="bg-white p-3 rounded shadow">
                <div className="h-40 bg-gray-100 rounded mb-2 flex items-center justify-center text-slate-400">Image</div>
                <div className="font-semibold">{it.title}</div>
                <div className="text-sm text-slate-600">₹{it.price}</div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

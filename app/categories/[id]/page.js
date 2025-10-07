import categories from '../../data/categories'
import Link from 'next/link'
import client from '../../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function CategoryPage({ params }){
  const id = params.id
  const cat = categories.find(c=>c.id===id)
  if(!cat) return <div>Category not found</div>

  // fetch providers from MongoDB that match this category
  const mongo = client
  await mongo.connect()
  const db = mongo.db()
  const docs = await db.collection('providers').find({ $or: [ { 'services.categoryId': id }, { categoryId: id } ] }).toArray()
  const relatedProviders = docs.map(p=>({ id: p._id?.toString() || p.id, name: p.name, location: p.location }))

  return (
    <div>
      <h1 className="text-3xl font-bold text-pink-600">{cat.name}</h1>
      <p className="text-slate-600 mt-2">{cat.description}</p>

      <section className="mt-6">
        <h2 className="text-xl font-semibold">Subservices</h2>
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {cat.items.map((s,idx)=> (
            <div key={idx} className="bg-white p-3 rounded">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{s}</div>
                </div>
                <Link href={`/categories/${id}/sub/${encodeURIComponent(s)}`} className="text-pink-600">View providers</Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Providers in {cat.name}</h2>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4">
          {relatedProviders.map(p=> (
            <Link key={p.id} href={`/provider/${p.id}`} className="block bg-white p-4 rounded shadow hover:shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-pink-100 rounded flex items-center justify-center text-pink-600 font-bold">{p.name[0]}</div>
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-slate-600">{p.location}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

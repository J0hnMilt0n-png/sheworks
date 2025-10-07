import client from '../../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function BookingPage({ params }){
  const id = params.id
  const mongo = client
  await mongo.connect()
  const db = mongo.db()
  const p = await db.collection('providers').findOne({ _id: new ObjectId(id) })
  if(!p) return <div>Provider not found</div>

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Book {p.name}</h1>
      <div className="bg-white p-6 rounded shadow mt-4">
        <label className="block">Service</label>
        <select className="mt-1 w-full border rounded p-2">
          {p.portfolio?.map((it,idx)=> <option key={idx} value={it.title}>{it.title} — ₹{it.price}</option>)}
        </select>

        <label className="block mt-4">Date & Time</label>
        <input type="datetime-local" className="mt-1 w-full border rounded p-2" />

        <label className="block mt-4">Additional details</label>
        <textarea className="mt-1 w-full border rounded p-2" rows="4" />

        <div className="mt-4 flex gap-3">
          <button className="bg-pink-600 text-white px-4 py-2 rounded">Confirm & Pay</button>
          <button className="border px-4 py-2 rounded">Pay on delivery</button>
        </div>
      </div>
    </div>
  )
}

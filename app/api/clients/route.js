import clientPromise from '../../../lib/mongodb'
import { hashPassword } from '../../../lib/auth'

export async function POST(req){
  const body = await req.json()
  const { name, contact, email, password } = body
  if(!email || !password) return new Response(JSON.stringify({error:'email and password required'}), { status:400 })

  const client = await clientPromise.connect()
  const db = client.db()
  const existing = await db.collection('clients').findOne({ email })
  if(existing) return new Response(JSON.stringify({ error: 'User already exists' }), { status: 409 })

  const pwHash = await hashPassword(password)
  const doc = { name, contact, email, password: pwHash, createdAt: new Date() }
  const res = await db.collection('clients').insertOne(doc)
  return new Response(JSON.stringify({ ok: true, id: res.insertedId.toString() }), { status: 201 })
}

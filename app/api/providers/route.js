import clientPromise from '../../../lib/mongodb'
import { hashPassword } from '../../../lib/auth'

export async function GET(){
  const client = await clientPromise.connect()
  const db = client.db()
  const list = await db.collection('providers').find({}).toArray()
  return new Response(JSON.stringify(list), { status: 200 })
}

export async function POST(req){
  const body = await req.json()
  const { name, location, bio, email, password, services, profilePic } = body
  if(!email || !password) return new Response(JSON.stringify({error:'email and password required'}), { status:400 })

  const client = await clientPromise.connect()
  const db = client.db()
  const existing = await db.collection('providers').findOne({ email })
  if(existing) return new Response(JSON.stringify({ error: 'Provider already exists' }), { status: 409 })

  const pwHash = await hashPassword(password)
  const doc = { name, location, bio, email, password: pwHash, services: services || [], profilePic: profilePic || '', createdAt: new Date() }
  const res = await db.collection('providers').insertOne(doc)
  return new Response(JSON.stringify({ ok: true, id: res.insertedId.toString() }), { status: 201 })
}

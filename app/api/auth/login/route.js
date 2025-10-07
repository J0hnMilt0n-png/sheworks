import clientPromise from '../../../../lib/mongodb'
import { verifyPassword, signToken } from '../../../../lib/auth'

export async function POST(req){
  const { email, password, role='client' } = await req.json()
  if(!email || !password) return new Response(JSON.stringify({error:'email and password required'}), { status:400 })

  const client = await clientPromise.connect()
  const db = client.db()
  const col = role === 'provider' ? 'providers' : 'clients'
  const user = await db.collection(col).findOne({ email })
  if(!user) return new Response(JSON.stringify({ error: 'Invalid credentials' }), { status: 401 })

  const ok = await verifyPassword(password, user.password)
  if(!ok) return new Response(JSON.stringify({ error: 'Invalid credentials' }), { status: 401 })

  const token = signToken({ sub: user._id.toString(), role })
  return new Response(JSON.stringify({ token, user: { id: user._id.toString(), email: user.email, name: user.name } }), { status: 200 })
}

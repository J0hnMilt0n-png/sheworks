import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function hashPassword(password){
  const salt = await bcrypt.genSalt(10)
  return bcrypt.hash(password, salt)
}

export async function verifyPassword(password, hash){
  return bcrypt.compare(password, hash)
}

export function signToken(payload){
  return jwt.sign(payload, process.env.JWT_SECRET || 'dev-secret', { expiresIn: '7d' })
}

export function verifyToken(token){
  try{
    return jwt.verify(token, process.env.JWT_SECRET || 'dev-secret')
  }catch(e){
    return null
  }
}

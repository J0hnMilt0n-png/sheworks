import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
let client
let clientPromise

if (!uri) {
  throw new Error('Please add MONGODB_URI to your environment variables')
}

if (global._mongoClientPromise) {
  client = global._mongoClientPromise
} else {
  client = new MongoClient(uri)
  global._mongoClientPromise = client
}

export default client

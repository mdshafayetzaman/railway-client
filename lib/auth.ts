import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { MongoClient } from 'mongodb'

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.7xnwnzw.mongodb.net/`

const dbName = process.env.MONGODB_DB_NAME || 'railway'

declare global {
  var _mongoClient: MongoClient | undefined
}

const mongoClient = global._mongoClient ?? new MongoClient(uri)

global._mongoClient = mongoClient

const db = mongoClient.db(dbName)

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, {
    client: mongoClient,
  }),

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: 'string',
        required: false,
        defaultValue: 'passenger',
        input: false,
      },
    },
  },
})

// Get all registered users
export const getAllUsers = async () => {
  const users = await db.collection('user').find({}).toArray()

  return users
}

import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME || "railway";
const isBuild = process.env.NEXT_PHASE === "phase-production-build";

if (!uri && !isBuild) {
  throw new Error(
    "Missing MONGODB_URI. Add it to .env.local (see .env.example)."
  );
}

declare global {
  var _mongoClient: MongoClient | undefined;
}

export const mongoClient =
  global._mongoClient ?? new MongoClient(uri || "mongodb://127.0.0.1:27017/railway");
global._mongoClient = mongoClient;

export const db = mongoClient.db(dbName);

import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing from environment variables");
}

const dbName = process.env.DB_NAME || "helpinghands";

const client = new MongoClient(uri);

let database: Db | null = null;
let connectionPromise: Promise<Db> | null = null;

export async function connectDB(): Promise<Db> {
  if (database) {
    return database;
  }

  if (!connectionPromise) {
    connectionPromise = (async () => {
      await client.connect();

      const db = client.db(dbName);
      await db.command({ ping: 1 });

      database = db;
      console.log("MongoDB connected successfully!");

      return db;
    })().catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  return connectionPromise;
}

export { client };

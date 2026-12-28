import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("MONGODB_URI is missing from environment variables");
}

const client = new MongoClient(uri);

export async function connectDB() {
  await client.connect();

  const database = client.db("helpinghands");

  await database.command({ ping: 1 });

  console.log("MongoDB connected successfully!");

  return database;
}

export { client };

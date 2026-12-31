import { MongoClient, type Db } from "mongodb";
import { configureServerDns } from "./dns";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
  _mongoClient?: MongoClient;
};

function getUri() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  return uri;
}

function getDbName() {
  const dbName = process.env.DB_NAME;
  if (!dbName) throw new Error("DB_NAME is not set");
  return dbName;
}

function getClientPromise(): Promise<MongoClient> {
  if (!globalForMongo._mongoClientPromise) {
    configureServerDns();
    const client = new MongoClient(getUri(), { serverSelectionTimeoutMS: 5000 });
    globalForMongo._mongoClient = client;
    globalForMongo._mongoClientPromise = client.connect();
  }
  return globalForMongo._mongoClientPromise;
}

export async function getMongoClient(): Promise<MongoClient> {
  return getClientPromise();
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(getDbName());
}

export async function getNativeUsersCollection() {
  const db = await getDb();
  // Better Auth with mongodb adapter uses the "user" collection by default.
  return db.collection("user");
}

import mongoose, { type Mongoose } from "mongoose";

declare global {
  var db: Promise<Mongoose> | undefined;
}

export async function connectDB(): Promise<Mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is required");

  global.db ??= mongoose.connect(uri).catch((error: unknown) => {
    global.db = undefined;
    throw error;
  });
  return global.db;
}

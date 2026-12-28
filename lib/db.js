import mongoose from "mongoose";

export async function connectDB() {
  global.db ??= mongoose.connect(process.env.MONGODB_URI).catch((e) => {
    global.db = null;
    throw e;
  });
  return global.db;
}

import mongoose from "mongoose";

export default async function connectDB() {
  if (!process.env.MONGOURL) throw new Error("MONGOURL is missing from .env");
  await mongoose.connect(process.env.MONGOURL);
  console.log("Database connected successfully");
}

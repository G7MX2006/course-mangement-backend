import mongoose from "mongoose";

export default async function connectDB() {
  if (!process.env.MONGOURL) {
    throw new Error("MONGOURL is missing");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(process.env.MONGOURL);

  console.log("Database connected successfully");
}

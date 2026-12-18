import mongoose from "mongoose";
import { env } from "./env";

export const connectDB = async () => {
  try {
    await mongoose.connect(env.mongodbUri);
    console.log("Connected to database successfully");
  } catch(error: unknown) {
      console.error("Database connection failed");
      process.exit(1);
  }
}
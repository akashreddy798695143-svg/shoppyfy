import mongoose from 'mongoose';

const MONGODB_URI = "mongodb+srv://admin:Akashreddy14300@cluster0.n5lqzpm.mongodb.net/?appName=Cluster0";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

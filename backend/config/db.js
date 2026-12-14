import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;

    console.log("MongoDB URI exists:", Boolean(mongoURI));

    if (!mongoURI) {
      throw new Error("MONGO_URI is missing from backend/.env");
    }

    await mongoose.connect(mongoURI);

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;

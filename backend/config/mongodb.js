// MongoDB connection setup
import mongoose from "mongoose";

// asynchronous function runs in background
const connectDB = async () => {
  // logic to listen to connected event from mongoose
  mongoose.connection.on("connected", () => {
    // log confirmation message when it successfully connects
    console.log("MongoDB connected successfully");
  });

  // establish connection to MongoDB using connection string stored in .env file
  await mongoose.connect(`${process.env.MONGODB_URI}`);
};

export default connectDB;

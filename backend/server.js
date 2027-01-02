import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

// initialise express application instance
const app = express();

// load port from env variable
const port = process.env.PORT || 4000;

connectDB(); // call the connectDB function to establish connection to MongoDB database
connectCloudinary();

// set up global middleware
app.use(express.json()); // to pass incoming JS requests so that the data is available on request body
app.use(cors()); // all incoming requests can be made

app.use("/api/users", userRouter); // route for user registration and login
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);

// healthcheck
app.get("/", (req, res) => {
  res.send("Server is running/API is working");
});

// listen for incoming HTTP requests on the configured port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

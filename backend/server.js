import express from "express";
import cors from "cors";

// initialise express application instance
const app = express();

// load port from env variable
const port = process.env.PORT || 4000;

// set up global middleware
app.use(express.json()); // to pass incoming JS requests so that the data is available on request body
app.use(cors()); // all incoming requests can be made

// healthcheck
app.get("/", (req, res) => {
  res.send("Server is running/API is working");
});

// listen for incoming HTTP requests on the configured port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

import express from "express";
import cors from "cors";
import connectDB from "./config/database.js";
import tweetRouter from "./router/tweetRouter.js";

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", tweetRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on 3000");
});

import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js"; // your DB connection function
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());

// Connect to MongoDB
connectDB();

app.use("/api", itemRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

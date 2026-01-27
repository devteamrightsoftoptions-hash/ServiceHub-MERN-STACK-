import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import workerRoutes from "./routes/workerRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/data", authRoutes)
app.use("/api/worker",workerRoutes)
app.use("/api/categories", adminRoutes);
app.use("/api/users", adminRoutes)
app.use("/api/bookings",adminRoutes)
app.use("/api/worker", workerRoutes)


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
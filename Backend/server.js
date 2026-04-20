import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import workerRoutes from "./routes/workerRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import availabilityRoutes from "./routes/availabilityRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";
import Chat from "./models/chatModel.js";
import path from "path";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDB();

import initializeSocket from "./socket.js";

const app = express();
const server = createServer(app);

// Initialize Socket.IO
initializeSocket(server);

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/data", authRoutes)
app.use("/api/worker", rateLimiter({ limit: 50, windowMs: 60000 }), workerRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/categories", categoryRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/reviews", reviewRoutes)
app.use("/api/upload", uploadRoutes)
app.use("/api/payment", rateLimiter({ limit: 20, windowMs: 60000 }), paymentRoutes)
app.use("/api/availability", availabilityRoutes)

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
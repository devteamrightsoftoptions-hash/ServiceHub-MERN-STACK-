import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { sendMessage, getMessages, getAllMessages } from "../controllers/chatController.js";

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

// Send a message
router.post("/send", sendMessage);

// Get all messages for conversations list
router.get("/all", getAllMessages);

// Get chat history with a specific user
router.get("/:userId", getMessages);

export default router;

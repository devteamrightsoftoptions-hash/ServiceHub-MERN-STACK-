import Chat from "../models/chatModel.js";
import User from "../models/userModel.js";
import Worker from "../models/Worker/profileModel.js";

// Helper to resolve potential worker profile ID to its associated user ID
async function resolveUserId(id) {
  try {
    const worker = await Worker.findById(id);
    if (worker) return worker.user.toString();
    return id;
  } catch (error) {
    return id;
  }
}

/**
 * Send a message
 */
export const sendMessage = async (req, res) => {
  try {
    const { receiverId, text, message } = req.body;
    const senderId = req.user.userId; // From auth middleware

    // Debug logging to track the issue
    console.log('Chat Debug - Sender:', senderId);
    console.log('Chat Debug - Receiver:', receiverId);
    console.log('Chat Debug - Message:', text || message);

    // Support both 'text' and 'message' field names
    const messageText = text || message;

    // Validate receiver ID
    if (!receiverId) {
      return res.status(400).json({
        success: false,
        message: "Receiver ID is required",
      });
    }

    const resolvedReceiverId = await resolveUserId(receiverId);

    const newMessage = await Chat.create({
      senderId,
      receiverId: resolvedReceiverId,
      message: messageText,
    });

    // Populate sender info for better frontend experience
    const populatedMessage = await Chat.findById(newMessage._id)
      .populate("senderId", "username profileImage")
      .populate("receiverId", "username profileImage");

    console.log('Chat Debug - Created message:', populatedMessage);

    res.status(201).json({
      success: true,
      data: populatedMessage,
    });
  } catch (error) {
    console.error('Chat Debug - Error:', error.message);
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

/**
 * Get chat history between two users
 */
export const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const myId = req.user.userId;

    const resolvedUserId = await resolveUserId(userId);

    const messages = await Chat.find({
      $or: [
        { senderId: myId, receiverId: resolvedUserId },
        { senderId: resolvedUserId, receiverId: myId },
      ],
    })
    .populate("senderId", "username profileImage")
    .populate("receiverId", "username profileImage")
    .sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      messages: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching messages",
      error: error.message,
    });
  }
};

// Get all messages for the current user (for conversations list)
export const getAllMessages = async (req, res) => {
  try {
    const myId = req.user.userId;

    const messages = await Chat.find({
      $or: [
        { senderId: myId },
        { receiverId: myId },
      ],
    })
    .populate("senderId", "username profileImage")
    .populate("receiverId", "username profileImage")
    .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      messages: messages,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching messages",
      error: error.message,
    });
  }
};


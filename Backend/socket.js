import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import Chat from "./models/chatModel.js";
import Worker from "./models/Worker/profileModel.js";

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: ["http://localhost:5173", "http://localhost:5174"],
      methods: ["GET", "POST"],
    },
  });

  const connectedUsers = new Map(); // userId -> socketId

  // Middleware for Socket.IO authentication
  io.use((socket, next) => {
    const token = socket.handshake.auth.token || socket.handshake.query.token;
    if (!token) {
      return next(new Error("Authentication error: Token missing"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = String(decoded.userId || decoded._id);
      next();
    } catch (err) {
      next(new Error("Authentication error: Invalid token"));
    }
  });

  io.on("connection", (socket) => {
    const userId = socket.userId;
    console.log(`User connected: ${userId} (${socket.id})`);

    // Add to connected users and join personal room
    connectedUsers.set(userId, socket.id);
    socket.join(userId);

    // Broadcast updated online status
    io.emit("online_users", Array.from(connectedUsers.keys()));

    // Helper to resolve potential worker profile ID
    const resolveId = async (id) => {
      try {
        const worker = await Worker.findById(id);
        return worker ? worker.user.toString() : id;
      } catch {
        return id;
      }
    };

    // Standardized Message Event
    socket.on("message:send", async (data) => {
      try {
        const { receiverId, message } = data;
        const senderId = socket.userId;

        if (!receiverId || !message) return;

        const resolvedReceiverId = await resolveId(receiverId);

        // Persist to DB
        const newMessage = await Chat.create({
          senderId,
          receiverId: resolvedReceiverId,
          message,
        });

        // Populate for immediate delivery
        const populated = await Chat.findById(newMessage._id)
          .populate("senderId", "username profileImage")
          .populate("receiverId", "username profileImage");

        // Deliver to receiver and confirmation to sender
        io.to(resolvedReceiverId).emit("message:receive", populated);
        socket.emit("message:sent", populated);

        console.log(`Message delivered: ${senderId} -> ${resolvedReceiverId}`);
      } catch (error) {
        console.error("Socket Message Error:", error);
        socket.emit("error", { message: "Failed to process message" });
      }
    });

    // Typing Indicators
    socket.on("typing:start", async (receiverId) => {
      const resolvedReceiverId = await resolveId(receiverId);
      socket.to(resolvedReceiverId).emit("user:typing", { userId, isTyping: true });
    });

    socket.on("typing:stop", async (receiverId) => {
      const resolvedReceiverId = await resolveId(receiverId);
      socket.to(resolvedReceiverId).emit("user:typing", { userId, isTyping: false });
    });

    // Disconnect handling
    socket.on("disconnect", () => {
      console.log(`User disconnected: ${userId}`);
      connectedUsers.delete(userId);
      
      // Small buffer to avoid "offline/online" flashing on refresh
      setTimeout(() => {
        if (!connectedUsers.has(userId)) {
          io.emit("online_users", Array.from(connectedUsers.keys()));
        }
      }, 2000);
    });
  });

  return io;
};

export default initializeSocket;

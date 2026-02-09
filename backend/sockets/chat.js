const jwt = require("jsonwebtoken");
const Message = require("../models/Message");
const Match = require("../models/Match");
const User = require("../models/User");
const { moderateText, moderateImage } = require("../services/moderation.service");

const onlineUsers = new Map(); // userId -> socketId

const setupSocket = (io) => {

  //  Auth
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token;
      if (!token) return next(new Error("No token"));

      const payload = jwt.verify(token, process.env.JWT_SECRET);
      socket.userId = payload.userId;
      next();
    } catch {
      next(new Error("Unauthorized"));
    }
  });

  io.on("connection", async (socket) => {
    const userId = socket.userId;

    //  Mark online
    onlineUsers.set(userId.toString(), socket.id);
    await User.findByIdAndUpdate(userId, {
      isOnline: true,
      lastActive: new Date()
    });

    socket.broadcast.emit("userOnline", userId);

    // ==========================
    // JOIN MATCH ROOM
    // ==========================
    socket.on("joinMatch", async (matchId) => {
      const match = await Match.findById(matchId);
      if (!match || !match.users.includes(userId)) return;

      socket.join(`match_${matchId}`);
    });

    // ==========================
    // SEND MESSAGE
    // ==========================
    socket.on("sendMessage", async (data) => {
      try {
        const { matchId, content, type } = data;

        // 🔐 Match validation
        const match = await Match.findById(matchId);
        if (!match || !match.users.includes(userId)) return;

        let nsfw = false;
        let toxicityScore = 0;

        if (type === "TEXT") {
          toxicityScore = await moderateText(content);
          if (toxicityScore > 0.7) {
            socket.emit("toxicityWarning", {
              message: "Please edit your message"
            });
            return;
          }
        }

        if (type === "IMAGE") {
          nsfw = await moderateImage(content);
        }

        const message = await Message.create({
          matchId,
          senderId: userId,
          content,
          type,
          nsfw,
          toxicityScore
        });

        io.to(`match_${matchId}`).emit("newMessage", message);
      } catch (err) {
        socket.emit("messageError", {
          message: "Message failed to send"
        });
      }
    });

    // ==========================
    // MARK READ
    // ==========================
    socket.on("markRead", async ({ matchId }) => {
      await Message.updateMany(
        { matchId, receiverId: userId, read: false },
        { read: true, readAt: new Date() }
      );
    });

    // ==========================
    // DISCONNECT
    // ==========================
    socket.on("disconnect", async () => {
      onlineUsers.delete(userId.toString());

      await User.findByIdAndUpdate(userId, {
        isOnline: false,
        lastActive: new Date()
      });

      socket.broadcast.emit("userOffline", userId);
    });
  });
};

module.exports = { setupSocket };

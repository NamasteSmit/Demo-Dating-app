const { Router } = require("express");
const { protect } = require("../middleware/auth.middleware");
const updateLastActive = require("../middleware/updateLastActive")
const {
  getMessages,
  getChatList,sendMessage, deleteChat,
} = require("../controllers/chat.controller");

const router = Router();

/**
 * 🔹 Chat list (Inbox)
 */
router.get("/chats", protect,updateLastActive, getChatList);

/**
 * 🔹 Messages of a single match/chat
 */
router.get("/messages/:matchId", protect,updateLastActive, getMessages);


router.post("/:matchId", protect, sendMessage);
 router.delete("/:matchId", protect, deleteChat);

module.exports = router;

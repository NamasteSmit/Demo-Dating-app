const Message = require("../models/Message");
const Match = require("../models/Match");

/**
 * GET messages of a match
 */
const getMessages = async (req, res) => {
  try {
    const userId = req.user._id;
    const { matchId } = req.params;

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 30;
    const skip = (page - 1) * limit;

    //  Check match access
    const match = await Match.findById(matchId);
    if (!match || !match.users.some(u => u.toString() === userId.toString())) {
      return res.status(403).json({ message: "Access denied" });
    }

    //  Fetch messages (latest first for pagination)
    const messages = await Message.find({
      matchId,
      deletedFor: { $ne: userId }
    })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("senderId", "name photos")
      .lean();

    //  Mark messages as read
    await Message.updateMany(
      {
        matchId,
        receiverId: userId,
        read: false
      },
      {
        read: true,
        readAt: new Date()
      }
    );

    res.json({
      page,
      limit,
      messages: messages.reverse() // UI wants old → new
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch messages" });
  }
};
const getChatList = async (req, res) => {
  try {
    const userId = req.user._id;

    const chats = await Message.aggregate([
      {
        $match: {
          deletedFor: { $ne: userId },
          $or: [
            { senderId: userId },
            { receiverId: userId }
          ]
        }
      },
      { $sort: { createdAt: -1 } },

      {
        $group: {
          _id: "$matchId",
          lastMessage: { $first: "$content" },
          lastAt: { $first: "$createdAt" },

          otherUserId: {
            $first: {
              $cond: [
                { $eq: ["$senderId", userId] },
                "$receiverId",
                "$senderId"
              ]
            }
          },

          unreadCount: {
            $sum: {
              $cond: [
                {
                  $and: [
                    { $eq: ["$receiverId", userId] },
                    { $eq: ["$read", false] }
                  ]
                },
                1,
                0
              ]
            }
          }
        }
      },
      { $sort: { lastAt: -1 } }
    ]);

    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: "Failed to load chat list" });
  }
};

/** * SEND message */ 
const sendMessage = async (req, res) => {
   try { const { matchId } = req.params;
    const { content, type = "TEXT" } = req.body; 
    if (!content?.trim()) { 
      return res.status(400).json({ message: "Message content required" }); 
    } 
    const message = await Message.create({ matchId, senderId: req.user._id, content, type, }); 
    const populatedMessage = await message.populate( "senderId", "name" ); 
    res.status(201).json(populatedMessage); 
  } catch (err) { 
    console.error(err); res.status(500).json({ message: "Failed to send message" });
   } };
    
    /** * DELETE entire chat */ 
    const deleteChat = async (req, res) => {
       try { const { matchId } = req.params; 
       await Message.deleteMany({ matchId });
        res.json({ message: "Chat deleted" }); 
      } catch (err) { 
        res.status(500).json({ message: "Failed to delete chat" }); 
      } };

module.exports = { getMessages, getChatList,deleteChat,sendMessage };

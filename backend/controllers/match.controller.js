const Match = require("../models/Match");
const User = require("../models/User");
const { resetDailyLimitIfNeeded } = require("../utils/dailyLimit");

const likeUser = async (req, res) => {
  try {
    const sender = req.user;
    const { receiverId } = req.body;

    if (!receiverId) {
      return res.status(400).json({ success: false });
    }

    // 🔁 Prevent duplicate like
    const alreadyLiked = await Match.findOne({
      sender: sender._id,
      receiver: receiverId,
    });

    if (alreadyLiked) {
      return res.json({
        success: true,
        alreadyLiked: true,
        matched: alreadyLiked.status === "matched",
      });
    }

    // 🔄 Reset daily swipe
    const wasReset = resetDailyLimitIfNeeded(sender);
    if (wasReset) await sender.save();

    // 🚫 Swipe limit
    if (!sender.isPremium && sender.dailySwipeCount >= 5) {
      return res.status(403).json({
        success: false,
        limitReached: true,
      });
    }

    // 🧠 CHECK REVERSE LIKE
    const reverseLike = await Match.findOne({
      sender: receiverId,
      receiver: sender._id,
      status: "liked",
    });

    let isMatch = false;

    if (reverseLike) {
      // 🎉 MATCH FOUND
      reverseLike.status = "matched";
      await reverseLike.save();

      await Match.create({
        sender: sender._id,
        receiver: receiverId,
        status: "matched",
      });

      isMatch = true;
    } else {
      // ❤️ NORMAL LIKE
      await Match.create({
        sender: sender._id,
        receiver: receiverId,
        status: "liked",
      });
    }

    // 🧠 Update user swipe info
    await User.findByIdAndUpdate(sender._id, {
      $addToSet: { likedUsers: receiverId },
      $pull: { passedUsers: receiverId },
      $inc: { dailySwipeCount: 1 },
      $set: { lastSwipeDate: new Date() },
    });

    return res.json({
      success: true,
      matched: isMatch,
      remaining: sender.isPremium
        ? "unlimited"
        : 5 - (sender.dailySwipeCount + 1),
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.json({ success: true, alreadyLiked: true });
    }

    console.error("LIKE ERROR:", err);
    return res.status(500).json({ success: false });
  }
};

module.exports = { likeUser };

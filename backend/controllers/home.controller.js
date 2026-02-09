const User = require("../models/User");
const Match = require("../models/Match");
const { resetDailyLimitIfNeeded } = require("../utils/dailyLimit");

const getHomeProfiles = async (req, res) => {
  try {
    const currentUser = req.user;
    const userId = currentUser._id;

    // 🔁 Reset daily swipe ONLY if needed
    const wasReset = resetDailyLimitIfNeeded(currentUser);
    if (wasReset) await currentUser.save();

    // 🧠 Find users I already liked
    const liked = await Match.find({ sender: userId }).select("receiver");
    const likedIds = liked.map(l => l.receiver);

    // 🧠 Find users who liked me (optional but recommended)
    const likedMe = await Match.find({ receiver: userId }).select("sender");
    const likedMeIds = likedMe.map(l => l.sender);

    const excludeIds = [
      userId,
      ...likedIds,
      ...likedMeIds,
    ];

    // ✅ Fetch only NEW profiles
    const users = await User.find({
      _id: { $nin: excludeIds },
  "photos.0": { $exists: true },
    })
      .limit(5)
      .select("name age city pronouns bio interests photos verified privacy");

    return res.json({
      success: true,
      users,
    });

  } catch (err) {
    console.error("Home Profiles Error:", err);
    res.status(500).json({ success: false });
  }
};

module.exports = { getHomeProfiles };

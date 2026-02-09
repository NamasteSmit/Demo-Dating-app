const User = require("../models/User");

const updateLastActive = async (req, res, next) => {
  if (!req.user) return next();

  const now = Date.now();
  const last = req.user.lastActive?.getTime() || 0;

  // update only if 30 seconds passed
  if (now - last > 30000) {
    await User.findByIdAndUpdate(req.user._id, {
      lastActive: new Date(),
      isOnline: true
    });
  }

  next();
};

module.exports = updateLastActive;

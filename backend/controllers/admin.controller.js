const User = require("../models/User");

// GET → /api/admin/pending-verifications
const getPendingVerifications = async (req, res) => {
  try {
    const pendingUsers = await User.find({
      "selfieVerification.status": "pending"
    }).select("name selfieVerification phone email");

    res.json({
      success: true,
      count: pendingUsers.length,
      users: pendingUsers
    });
  } catch (error) {
    console.error("Get pending verifications error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// PUT → /api/admin/verify-selfie/:userId
const verifySelfie = async (req, res) => {
  try {
    const { userId } = req.params;
    const { approved } = req.body; // true to approve, false to reject

    if (typeof approved !== "boolean") {
      return res.status(400).json({ 
        success: false, 
        message: "approved field must be boolean" 
      });
    }

    const status = approved ? "approved" : "rejected";

    const user = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "selfieVerification.status": status,
          "selfieVerification.verifiedAt": new Date(),
          "selfieVerification.verifiedBy": req.user?._id || "admin", // Store admin who approved
          verified: approved, // Mark user as verified if approved
        }
      },
      { new: true }
    ).select("-__v");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    console.log(`✅ Selfie ${status} for user ${userId}`);

    res.json({
      success: true,
      message: `Selfie ${status}`,
      user
    });

  } catch (error) {
    console.error("Verify selfie error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// GET → /api/admin/user-verification/:userId
const getUserVerificationStatus = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select("name selfieVerification verified");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      name: user.name,
      verified: user.verified,
      selfieVerification: user.selfieVerification
    });
  } catch (error) {
    console.error("Get user verification error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

module.exports = {
  getPendingVerifications,
  verifySelfie,
  getUserVerificationStatus
};

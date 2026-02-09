const User = require("../models/User");
const { detectFaceFromBuffer } = require("../utils/faceCheck");
const fs = require("fs");

// POST → /api/auth/user
const createUser = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    // Find the authenticated user and update their name
    const existingUser = await User.findById(req.user._id);

    if (existingUser && existingUser.name) {
      return res.status(200).json({ success: true, message: "Profile already exists", user: existingUser });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { name: name.trim() } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    console.log("Create User Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// GET → /api/auth/me
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-__v");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("Get Profile Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// PUT → /api/auth/me
// PUT → /api/users/update

// PUT → /api/users/update
const updateProfile = async (req, res) => {
  try {
    let updates = { ...req.body };

    /* ================= SECURITY: BLOCK FIELDS ================= */
    delete updates._id;
    delete updates.email;
    delete updates.phone;
    delete updates.isPremium;
    delete updates.verified;
    delete updates.photos; // ❗ photos handled separately
    delete updates.selfieVerification;

    /* ================= IGNORE FRONTEND-ONLY FIELDS ================= */
    delete updates.minAge;
    delete updates.maxAge;
    delete updates.distance;

    /* ================= SAFE ARRAY PARSING ================= */
    const arrayFields = ["pronouns", "identities", "interests", "intentions"];

    arrayFields.forEach((field) => {
      if (typeof updates[field] === "string") {
        try {
          updates[field] = JSON.parse(updates[field]);
        } catch (err) {
          console.log(`⚠️ ${field} JSON parse failed`);
          delete updates[field];
        }
      }

      // Ensure arrays
      if (updates[field] && !Array.isArray(updates[field])) {
        delete updates[field];
      }
    });

    /* ================= AGE VALIDATION ================= */
    if (updates.age !== undefined) {
      const age = Number(updates.age);
      if (isNaN(age) || age < 18 || age > 100) {
        return res.status(400).json({
          success: false,
          message: "Invalid age value",
        });
      }
      updates.age = age;
    }

    /* ================= CLEAN EMPTY VALUES ================= */
    Object.keys(updates).forEach((key) => {
      if (
        updates[key] === "" ||
        updates[key] === null ||
        updates[key] === undefined
      ) {
        delete updates[key];
      }
    });

    /* ================= UPDATE USER ================= */
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true }
    ).select("-__v");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user,
    });

  } catch (err) {
    console.error("❌ Update profile error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


const verifySelfieLive = async (req, res) => {
  try {
    console.log("🔍 Verify Selfie Debug:", {
      filesCount: Array.isArray(req.files) ? req.files.length : 0,
    });

    const files = Array.isArray(req.files) ? req.files : [];

    if (files.length === 0) {
      return res.status(400).json({ 
        success: false, 
        message: "No images uploaded",
      });
    }

    // Build URLs for each saved file
    const photoUrls = files.map((f) => `/uploads/selfies/${f.filename}`);

    // Update user with selfie verification pending and save all photos
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          "selfieVerification.photoUrl": photoUrls[0],
          "selfieVerification.photos": photoUrls.map((u) => ({ url: u })),
          "selfieVerification.status": "pending",
          "selfieVerification.uploadedAt": new Date(),
        }
      },
      { new: true }
    ).select("-__v");

    console.log("✅ Selfie saved and marked as pending verification");

    return res.status(200).json({ 
      success: true, 
      message: "Verification pending admin approval",
      user
    });

  } catch (err) {
    console.error("Live Verification Error:", err.message, err.stack);
    return res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

// POST /api/upload-photo
const uploadPhotosController = async (req, res) => {
  try {
    if (!req.photoUrls || req.photoUrls.length === 0) {
      return res.status(400).json({ error: "No photos uploaded" });
    }

    const isSelfie = req.body.isSelfie === "true";

    const user = await User.findById(req.user._id);

    // Check if user already has a primary photo
    const hasPrimary = user.photos.some(p => p.isPrimary);

    const photosToInsert = req.photoUrls.map((uploaded, index) => ({
      url: uploaded.url,
      verified: isSelfie,        // only selfies are verified
      isSelfie,
      isPrimary: !hasPrimary && index === 0, // first photo becomes primary
    }));

    user.photos.push(...photosToInsert);

    // Mark user verified only if selfie uploaded
    if (isSelfie) {
      user.verified = true;
    }

    await user.save();

    // return res.json({
    //   success: true,
    //   message: "Photo(s) uploaded successfully",
    //   photos: user.photos,
    // });
    return res.json({
  success: true,
  message: "Photo(s) uploaded successfully",
  photo: photosToInsert[photosToInsert.length - 1], // 👈 single photo
});

  } catch (err) {
    console.error("Upload Error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};
const updatePrivacySettings = async (req, res) => {
  try {
    const { privacy } = req.body;

    if (!privacy) {
      return res.status(400).json({
        success: false,
        message: "Privacy settings missing",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { privacy } },
      { new: true }
    ).select("-__v");

    return res.json({
      success: true,
      message: "Privacy settings updated successfully",
      user: updatedUser,
    });

  } catch (err) {
    console.log("Privacy update error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// PUT /api/auth/location
const updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude required",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        $set: {
          location: {
            type: "Point",
            coordinates: [longitude, latitude],
          },
        },
      },
      { new: true }
    );

    res.json({ success: true, user });
  } catch (err) {
    console.log("Location update error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
const getNearbyUsers = async (req, res) => {
  try {
    const userId = req.user._id;
    const distanceKm = parseFloat(req.query.distance) || 30;

    const currentUser = await User.findById(userId);

    if (!currentUser?.location?.coordinates?.length) {
      return res.status(400).json({
        success: false,
        message: "User location not set",
      });
    }

    // 🚫 Exclude liked + passed + self
    const excludedIds = [
      ...(currentUser.likedUsers || []),
      ...(currentUser.passedUsers || []),
      userId,
    ];

    const nearbyUsers = await User.find({
      _id: { $nin: excludedIds },
      location: {
        $nearSphere: {
          $geometry: {
            type: "Point",
            coordinates: currentUser.location.coordinates,
          },
          $maxDistance: distanceKm * 1000,
        },
      },
    });

    res.json({ success: true, users: nearbyUsers });
  } catch (err) {
    console.log("Get nearby users error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select(
      "-password -otp -otpExpiry"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("Get user by ID error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
}   // ❌ FUNCTION NOT CLOSED

}
const passUser = async (req, res) => {
  try {
    const userId = req.user._id;
    const { receiverId } = req.body;

    if (!receiverId) {
      return res.status(400).json({ success: false, message: "receiverId required" });
    }

    await User.findByIdAndUpdate(userId, {
      $addToSet: { passedUsers: receiverId },
      $pull: { likedUsers: receiverId },
    });

    return res.json({ success: true });
  } catch (err) {
    console.log("Pass user error:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


// delete user 
const deleteMyAccount = async (req, res) => {
  try {
    const userId = req.user._id;

    // ❗ Optional: clean related data here (matches, chats, etc.)
    // await Message.deleteMany({ senderId: userId });
    // await Match.deleteMany({ users: userId });

    await User.findByIdAndDelete(userId);

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully",
    });
  } catch (err) {
    console.error("Delete account error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = {
  createUser,
  getProfile,
  updateProfile,
  uploadPhotosController,
  updatePrivacySettings,
  verifySelfieLive,
  updateLocation,
  getNearbyUsers,
  getUserById,
  passUser,deleteMyAccount
};

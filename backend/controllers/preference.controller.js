const Preference = require("../models/preferencesModel");

// PUT → /api/preferences
const savePreferences = async (req, res) => {
  try {
    const userId = req.user._id;

    // ✅ Parse JSON FIRST
    ["identities", "interests"].forEach((key) => {
      if (typeof req.body[key] === "string") {
        try {
          req.body[key] = JSON.parse(req.body[key]);
        } catch (err) {
          console.log(`${key} JSON parse error`, err);
          req.body[key] = [];
        }
      }
    });

    // ✅ THEN destructure
    const {
      identities,
      interests,
      minAge,
      maxAge,
      distance,
    } = req.body;

    let pref = await Preference.findOne({ user: userId });

    if (pref) {
      // ✅ UPDATE
      if (identities) pref.identities = identities;
      if (interests) pref.interests = interests;
      if (minAge !== undefined) pref.minAge = minAge;
      if (maxAge !== undefined) pref.maxAge = maxAge;
      if (distance !== undefined) pref.distance = distance;

      await pref.save();
    } else {
      // ✅ CREATE
      pref = await Preference.create({
        user: userId,
        identities,
        interests,
        minAge,
        maxAge,
        distance,
      });
    }

    return res.json({
      success: true,
      message: "Preferences saved successfully",
      preferences: pref,
    });

  } catch (error) {
    console.error("Preferences Save Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// GET /api/preferences
const getPreferences = async (req, res) => {
  try {
    const pref = await Preference.findOne({ user: req.user._id });
    res.json({ success: true, preferences: pref });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};


module.exports = { savePreferences,getPreferences };

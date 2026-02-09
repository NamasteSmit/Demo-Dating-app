const mongoose = require("mongoose");

const preferenceSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  identities: {
    type: [String],
    default: [],
  },

  interests: {
    type: [String],
    default: [],
  },

  minAge: {
    type: Number,
    default: 18,
  },

  maxAge: {
    type: Number,
    default: 60,
  },

  distance: {
    type: Number,
    default: 25,
  },
}, { timestamps: true });

module.exports = mongoose.model("Preference", preferenceSchema);
const { Schema, model } = require("mongoose");

const messageSchema = new Schema(
  {
    matchId: {
      type: Schema.Types.ObjectId,
      ref: "Match",
      required: true,
      index: true
    },

    senderId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    content: {
      type: String,
      trim: true
    },

    type: {
      type: String,
      enum: ["TEXT", "IMAGE", "VOICE", "GIF"],
      default: "TEXT"
    },

    read: {
      type: Boolean,
      default: false
    },

    readAt: Date,

    nsfw: {
      type: Boolean,
      default: false
    },

    blurred: {
      type: Boolean,
      default: true
    },

    toxicityScore: Number,

    deletedFor: [{
      type: Schema.Types.ObjectId,
      ref: "User"
    }]
  },
  { timestamps: true }
);

messageSchema.index({ matchId: 1, createdAt: -1 });

module.exports = model("Message", messageSchema);

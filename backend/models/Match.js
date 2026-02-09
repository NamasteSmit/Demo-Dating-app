const { Schema, model } = require("mongoose");

const matchSchema = new Schema({
  sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
  receiver: { type: Schema.Types.ObjectId, ref: "User", required: true },

  status: {
    type: String,
    enum: ["liked", "matched", "rejected"],
    default: "liked",
  }
}, { timestamps: true });

matchSchema.index({ sender: 1, receiver: 1 }, { unique: true });

module.exports = model("Match", matchSchema);

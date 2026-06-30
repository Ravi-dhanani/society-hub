const mongoose = require("mongoose");

const fcmTokenSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  HeaightId: { type: mongoose.Schema.Types.ObjectId, ref: "Heaight" },
  buildingId: { type: mongoose.Schema.Types.ObjectId, ref: "Building" },
  token: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("FcmToken", fcmTokenSchema);

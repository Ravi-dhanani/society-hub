const mongoose = require("mongoose");

const flatSchema = new mongoose.Schema({
  buildingId: { type: mongoose.Schema.Types.ObjectId, ref: "Building" },
  flatNo: { type: String, required: true },
});

module.exports = mongoose.model("Flat", flatSchema);

const mongoose = require("mongoose");
const buildingSchema = new mongoose.Schema({
  societyId: { type: mongoose.Schema.Types.ObjectId, ref: "Society" },
  buildingName: { type: String, required: true },
});
module.exports = mongoose.model("Building", buildingSchema);

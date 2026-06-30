const mongoose = require("mongoose");

const VisitorSchema = new mongoose.Schema(
  {
    visitorName: String,

    mobile: String,

    vehicleNo: String,

    visitorType: {
      type: String,
      enum: [
        "ZOMATO",
        "SWIGGY",
        "AMAZON",
        "FLIPKART",
        "BLINKIT",
        "ZEPTO",
        "AC_SERVICE",
        "ELECTRICIAN",
        "PLUMBER",
        "MILKMAN",
        "NEWSPAPER",
        "COURIER",
        "HOUSEKEEPING",
        "MAID",
        "RELATIVE",
        "FRIEND",
        "GUEST",
        "OTHER",
      ],
      required: true,
    },

    image: {
      type: String,
      required: true, // typo fixed: "require" → "required"
    },

    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
    },

    buildingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Building",
    },

    flatId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Flat",
    },

    watchmanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    entryTime: Date,

    exitTime: Date,

    status: {
      type: String,
      enum: ["IN", "OUT"],
      default: "IN",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Visitor", VisitorSchema);

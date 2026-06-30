const mongoose = require("mongoose");

// const profilePicSchema = new mongoose.Schema(
//   {
//     image: { type: String, required: false },
//     id: { type: String, required: false },
//   },
//   { _id: false },
// );

const userSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      enum: ["SUPER_ADMIN", "ADMIN", "WATCHMAN"],
      required: true,
    },

    name: { type: String, required: true },

    email: { type: String, required: true },

    mobile: {
      type: String,
      unique: true,
    },

    password: { type: String, required: true },

    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society",
      required: function () {
        return this.role === "ADMIN" || this.role === "WATCHMAN";
      },

      default: null,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);

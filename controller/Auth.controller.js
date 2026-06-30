const authModel = require("../models/Auth.model");

const jwt = require("jsonwebtoken");

const cloudinary = require("../config/cloudinary");
const mongoose = require("mongoose");

const bcrypt = require("bcrypt");

exports.register = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    session.startTransaction();

    const { name, email, mobile, password, role, societyId } = req.body;

    // 1. Required fields check
    if (!name || !mobile || !password || !role) {
      return res.status(400).json({
        status: false,
        message: "All required fields are mandatory.",
      });
    }

    // 2. Role validation
    const allowedRoles = ["SUPER_ADMIN", "ADMIN", "WATCHMAN"];

    if (!allowedRoles.includes(role)) {
      return res.status(400).json({
        status: false,
        message: "Invalid role.",
      });
    }

    // 3. Super Admin must have email
    if (role === "SUPER_ADMIN" && !email) {
      return res.status(400).json({
        status: false,
        message: "Email is required for Super Admin.",
      });
    }

    // 4. Admin & Watchman must have societyId
    if ((role === "ADMIN" || role === "WATCHMAN") && !societyId) {
      return res.status(400).json({
        status: false,
        message: "Society id is required.",
      });
    }

    // 5. Check duplicate mobile
    const mobileExist = await authModel.findOne({ mobile });

    if (mobileExist) {
      return res.status(400).json({
        status: false,
        message: "Mobile already exists.",
      });
    }

    // 6. Check duplicate email (only if exists)
    if (email) {
      const emailExist = await authModel.findOne({ email });

      if (emailExist) {
        return res.status(400).json({
          status: false,
          message: "Email already exists.",
        });
      }
    }

    // 7. Hash password
    const hashPassword = await bcrypt.hash(password, 10);

    // 8. Create user
    const user = await authModel.create(
      [
        {
          name,
          email: email || null,
          mobile,
          password: hashPassword,
          role,
          societyId: societyId || null,
        },
      ],
      { session },
    );

    await session.commitTransaction();

    return res.status(201).json({
      status: true,
      message: "User registered successfully.",
      data: user[0],
    });
  } catch (error) {
    await session.abortTransaction();

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  } finally {
    session.endSession();
  }
};

exports.login = async (req, res) => {
  try {
    const { email, mobile, password } = req.body;

    let user;

    // -------------------------
    // SUPER ADMIN LOGIN
    // -------------------------
    if (email) {
      if (!password) {
        return res.status(400).json({
          status: false,
          message: "Password required for admin login",
        });
      }

      user = await authModel.findOne({
        email,
        role: "SUPER_ADMIN",
      });

      if (!user) {
        return res.status(400).json({
          status: false,
          message: "Invalid admin credentials",
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({
          status: false,
          message: "Invalid admin credentials",
        });
      }
    }

    // -------------------------
    // WATCHMAN / USER LOGIN
    // -------------------------
    else if (mobile) {
      user = await authModel.findOne({ mobile });

      if (!user) {
        return res.status(400).json({
          status: false,
          message: "Invalid mobile number",
        });
      }

      // NO PASSWORD CHECK HERE
      if (user.role === "SUPER_ADMIN") {
        return res.status(403).json({
          status: false,
          message: "Admin must login with email + password",
        });
      }
    } else {
      return res.status(400).json({
        status: false,
        message: "Email or mobile required",
      });
    }

    // -------------------------
    // COMMON CHECKS
    // -------------------------
    if (!user.isActive) {
      return res.status(403).json({
        status: false,
        message: "Account is deactivated",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
        societyId: user.societyId,
      },
      process.env.JWT_SECRET,
    );

    const userData = user.toObject();
    delete userData.password;

    return res.status(200).json({
      status: true,
      message: "Login successful",
      token,
      data: userData,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

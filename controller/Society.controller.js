const Society = require("../models/Society.model");

const getUserIdFromToken = require("../middleware/Auth");
exports.addSociety = async (req, res) => {
  try {
    const { name, address } = req.body;

    // 2. Validation
    if (!name) {
      return res.status(400).json({
        status: false,
        message: "Society name is required",
      });
    }

    // 3. Duplicate check
    const existingSociety = await Society.findOne({ name });

    if (existingSociety) {
      return res.status(400).json({
        status: false,
        message: "Society already exists",
      });
    }

    // 4. Create Society
    const society = await Society.create({
      name,
      address: address,
    });

    return res.status(201).json({
      status: true,
      message: "Society created successfully",
      data: society,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

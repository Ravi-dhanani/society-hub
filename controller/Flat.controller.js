const Flat = require("../models/Flat.model");
const Building = require("../models/Building.model");

// ADD FLAT (ONLY SUPER ADMIN)
exports.addFlat = async (req, res) => {
  try {
    const { buildingId, flatNo } = req.body;

    // 2. Validation
    if (!buildingId || !flatNo) {
      return res.status(400).json({
        status: false,
        message: "buildingId and flatNo are required",
      });
    }

    // 3. Check building exists
    const buildingExists = await Building.findById(buildingId);

    if (!buildingExists) {
      return res.status(404).json({
        status: false,
        message: "Building not found",
      });
    }

    const existingFlat = await Flat.findOne({
      buildingId,
      flatNo,
    });

    if (existingFlat) {
      return res.status(400).json({
        status: false,
        message: "Flat already exists in this building",
      });
    }

    // 5. Create flat
    const flat = await Flat.create({
      buildingId,
      flatNo,
    });

    return res.status(201).json({
      status: true,
      message: "Flat created successfully",
      data: flat,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

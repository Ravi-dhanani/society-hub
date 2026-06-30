const BuildingModel = require("../models/Building.model");
const authModel = require("../models/Auth.model");
const SocietyModel = require("../models/Society.model");

exports.addBuilding = async (req, res) => {
  try {
    const { societyId, buildingName } = req.body;

    // 2. Validation
    if (!societyId || !buildingName) {
      return res.status(400).json({
        status: false,
        message: "societyId and buildingName are required",
      });
    }

    // 3. Check society exists
    const societyExists = await SocietyModel.findById(societyId);

    if (!societyExists) {
      return res.status(404).json({
        status: false,
        message: "Society not found",
      });
    }

    // 4. Duplicate building check in same society
    const existing = await BuildingModel.findOne({
      societyId,
      buildingName,
    });

    if (existing) {
      return res.status(400).json({
        status: false,
        message: "Building already exists in this society",
      });
    }

    // 5. Create building
    const building = await BuildingModel.create({
      societyId,
      buildingName,
    });

    return res.status(201).json({
      status: true,
      message: "Building created successfully",
      data: building,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

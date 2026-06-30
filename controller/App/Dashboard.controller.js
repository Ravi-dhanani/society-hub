const getUserIdFromToken = require("../../middleware/Auth");
const Building = require("../../models/Building.model");
const Society = require("../../models/Society.model");

exports.getSocietyWithBuildings = async (req, res) => {
  try {
    const user = getUserIdFromToken(req.headers.authorization);

    if (user.role !== "WATCHMAN") {
      return res.status(403).json({
        status: false,
        message: "Only watchman allowed",
      });
    }

    if (user.societyId) {
      const society = await Society.findById(user.societyId).select(
        "_id name address isActive",
      );

      if (!society) {
        return res.status(404).json({
          status: false,
          message: "Society not found",
        });
      }
      const buildings = await Building.find({
        societyId: user.societyId,
      }).select("_id buildingName");

      return res.status(200).json({
        status: true,
        message: "Society and buildings fetched successfully",

        data: {
          society,
          buildings,
        },
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

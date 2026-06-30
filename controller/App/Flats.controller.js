const FlatModel = require("../../models/Flat.model");

exports.getFlatsByBuilding = async (req, res) => {
  try {
    const { buildingId } = req.params;

    const flats = await FlatModel.find({ buildingId }).select("_id flatNo");

    return res.status(200).json({
      status: true,
      message: "Flats fetched successfully",
      data: flats,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const Visitor = require("../models/Visitor.model");
const saveBase64Image = require("../middleware/UploadImage");

exports.addVisitor = async (req, res) => {
  try {
    let imageUrl = "";

    if (req.body.image) {
      imageUrl = await saveBase64Image(req.body.image); // save to uploads folder
    }

    const visitor = await Visitor.create({
      ...req.body,
      image: imageUrl,
      entryTime: new Date(),
      status: "IN",
    });

    res.status(201).json({
      status: true,
      message: "Visitor added successfully",
      data: visitor,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

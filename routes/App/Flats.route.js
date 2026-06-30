var express = require("express");
var router = express.Router();
const authenticate = require("../../middleware/AuthMiddleware");

const { getFlatsByBuilding } = require("../../controller/App/Flats.controller");

router.get("/get-flats/:buildingId", authenticate, getFlatsByBuilding);

module.exports = router;

var express = require("express");
const { addBuilding } = require("../controller/Building.controller");
var router = express.Router();
const authenticate = require("../middleware/AuthMiddleware");

router.post("/add", authenticate, addBuilding);

module.exports = router;

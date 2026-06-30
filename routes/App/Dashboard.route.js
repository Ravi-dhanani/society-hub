var express = require("express");
var router = express.Router();
const authenticate = require("../../middleware/AuthMiddleware");
const {
  getSocietyWithBuildings,
} = require("../../controller/App/Dashboard.controller");

router.get("/get-society-buildings", authenticate, getSocietyWithBuildings);

module.exports = router;

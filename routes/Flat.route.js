var express = require("express");
const { addFlat } = require("../controller/Flat.controller");
var router = express.Router();
const authenticate = require("../middleware/AuthMiddleware");

router.post("/add", authenticate, addFlat);

module.exports = router;

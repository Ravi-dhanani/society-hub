var express = require("express");
const { addSociety } = require("../controller/Society.controller");
var router = express.Router();
const upload = require("../middleware/upload");
const authenticate = require("../middleware/AuthMiddleware");

// /* GET home page. */
router.post("/add", authenticate, addSociety);

module.exports = router;

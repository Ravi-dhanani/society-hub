var express = require("express");
const { addVisitor } = require("../controller/Visitor.controller");
var router = express.Router();
const upload = require("../middleware/upload");
const authenticate = require("../middleware/AuthMiddleware");

// /* GET home page. */
router.post("/add", authenticate, upload.single("image"), addVisitor);

module.exports = router;

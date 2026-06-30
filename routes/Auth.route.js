var express = require("express");
const { register, login } = require("../controller/Auth.controller");
const upload = require("../middleware/upload");
var router = express.Router();

router.post("/register", register);
router.post("/login", login);

module.exports = router;

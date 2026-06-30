var express = require("express");
var cookieParser = require("cookie-parser");
require("dotenv").config();
const cors = require("cors");
const path = require("path");
var Auth = require("./routes/Auth.route.js");
var Society = require("./routes/Society.route.js");
var Building = require("./routes/Building.route.js");
var Flat = require("./routes/Flat.route.js");
var Visiter = require("./routes/Visiter.route.js");
var Dashboard = require("./routes/App/Dashboard.route.js");
var Flats = require("./routes/App/Flats.route.js");
const connectDB = require("./config/config.js");

var app = express();
const PORT = process.env.PORT || 5353;

// Middleware setup
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

connectDB();
app.use("/api/auth", Auth);
app.use("/api/Society", Society);
app.use("/api/Building", Building);
app.use("/api/Flat", Flat);
app.use("/api/Visiter", Visiter);
//app
app.use("/api/dashboard", Dashboard);
app.use("/api/flats", Flats);

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// error handler
module.exports = app;

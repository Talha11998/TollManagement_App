const express = require("express");
const router = express.Router();
const staffController = require("../Controllers/staffController");

router.post("/collecttoll", staffController.collectTollFee);

module.exports = router;

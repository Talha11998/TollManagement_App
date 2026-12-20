const express = require("express");
const router = express.Router();
const staffController = require("../Controllers/staffController");

router.post("/collecttoll", staffController.collecttoll);

module.exports = router;

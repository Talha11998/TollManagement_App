const express = require("express");
const router = express.Router();
const staffcontroller = require("../Controllers/stafflgn");

router.post("/stafflogin", staffcontroller.Stafflgn);
router.post("/collecttoll", staffcontroller.collecttoll);

module.exports = router;

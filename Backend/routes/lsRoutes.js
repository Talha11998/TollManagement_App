const express = require("express");
const router = express.Router();
const lsControllers = require("../Controllers/lsControllers");

router.post("/signingup", lsControllers.signup);
router.post("/loggingin", lsControllers.login);

module.exports = router;

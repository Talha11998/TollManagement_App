const express = require("express");
const router = express.Router();
const renewalController = require("../Controllers/renewalController");
const auth = require("../middleware/auth");

router.post("/renewal", auth.authenticate, renewalController.renew);
router.get("/payment-status/:orderId", renewalController.getPaymentStatus);

module.exports = router;

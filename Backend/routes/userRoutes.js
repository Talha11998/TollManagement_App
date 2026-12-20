const express = require("express");
const router = express.Router();
const userController = require("../Controllers/userController");
const auth = require("../middleware/auth");

router.post("/renewal",auth.authenticate, userController.renew);
router.get("/payment-status/:orderId", auth.authenticate,userController.getpaymentStatus);
router.get(
  "/transaction",
  auth.authenticate,
  userController.transaction,
);

module.exports = router;


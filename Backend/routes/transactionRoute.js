const express = require("express");
const router = express.Router();
const transactionController = require("../Controllers/transaction");
const auth = require("../middleware/auth");

router.get(
  "/transaction",
  auth.authenticate,
  transactionController.transaction,
);

module.exports = router;

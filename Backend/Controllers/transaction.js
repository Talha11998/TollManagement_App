const Pass = require("../models/pass");
const Payment = require("../models/Payment");
const User = require("../models/user");
const { Sequelize } = require("sequelize");

const transaction = async (req, res) => {
  try {
    const user = await Pass.findOne({ where: { id: req.user.id } });
    const payments = await Payment.findAll({
      where: { customerID: req.user.id },
      attributes: ["orderId", "orderAmount", "paymentStatus", "createdAt"],
      raw: true,
    });
    console.log("payments", payments);
    res.json(payments);
  } catch (err) {
    console.log(err);
    res.send(err);
  }
};

module.exports = { transaction };

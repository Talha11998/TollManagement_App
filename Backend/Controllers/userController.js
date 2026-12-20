const {createOrder,getPaymentStatus} = require("../Services/cashfreeService");
const Pass = require("../models/pass");
const Payment = require("../models/Payment");
const TollFeePayment = require("../models/tollfeepayment");


exports.renew = async (req, res) => {
  const orderId = "ORDER-" + Date.now();
  const orderAmount = req.body.amount;
  const orderCurrency = "INR";
  const customerID = String(req.user.id);
  const customerPhone = "9697532999";
  const passId = req.body.passId;
  const email = req.user.email;
  const fullname = req.body.fullname;
  const duration = req.body.duration;
  try {
    //* Create an order in Cashfree and get the payment session ID
    const paymentSessionId = await createOrder(
      orderId,
      orderAmount,
      orderCurrency,
      customerID,
      customerPhone,
      email,
      fullname,
    );

    //* Save payment details to the database
    const payment = await Payment.create({
      orderId,
      paymentSessionId,
      orderAmount,
      orderCurrency,
      paymentStatus: "Pending",
      customerID,
    });

    await Pass.create({
      passId,
      fullname,
      duration,
      amount: orderAmount,
      user_id: req.user.id,
    });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.error("Error processing payment:", error.message);
    res.status(500).json({ message: "Error processing payment" });
  }
};

exports.getPaymentStatus = async (req, res) => {
  try {
    const orderId = req.params.orderId;
    const orderStatus = await getPaymentStatus(orderId);
    if (req.user.dataValues.role === "user") {
      const order = await Payment.findOne({
        where: { orderId },
      });

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Payment record not found in database",
          orderId,
        });
      }

      order.paymentStatus = orderStatus;

      await order.save();
    } else {
      const order = await TollFeePayment.findOne({
        where: { orderId },
      });

      if (!order) {
        console.log("Payment record not found:", orderId);

        return res.status(404).json({
          success: false,
          message: "Payment record not found in database",
          orderId,
        });
      }

      order.paymentStatus = orderStatus;

      await order.save();
    }

    return res.status(200).json({
      success: true,
      paymentStatus: orderStatus,
    });
  } catch (error) {
    console.error("Error fetching payment status:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.transaction = async (req, res) => {
  try {
    const user = await Pass.findOne({ where: { id: req.user.id } });
    const payments = await Payment.findAll({
      where: { customerID: req.user.id },
      attributes: ["orderId", "orderAmount", "paymentStatus", "createdAt"],
      raw: true,
    });
    res.json(payments);
  } catch (err) {
    console.log(err);
    res.send(err);
  }
};
const { createOrder, getPaymentStatus } = require('../Services/cashfreeService');
const Pass=require('../models/pass');
const Payment = require("../models/Payment");

exports.renew = async (req, res) => {  
  console.log("details",req.body); 
  const orderId = "ORDER-" + Date.now();
  const orderAmount = req.body.amount;
  const orderCurrency = "INR";
  const customerID = `${req.user.id}`;
  const customerPhone = "9697532999";
  const passId = req.body.passId;
  const fullname = req.body.fullname;
  const duration = req.body.duration;

  try {
    //* Create an order in Cashfree and get the payment session ID
    const paymentSessionId = await createOrder(
      orderId,
      orderAmount,
      orderCurrency,
      customerID,
      customerPhone,fullname,fullname
    );
  console.log("SESSION ID:", paymentSessionId);
    //* Save payment details to the database
    await Payment.create({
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
        amount:orderAmount,
        user_id:req.user.id,
        });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.error("Error processing payment:", error.message);
    res.status(500).json({ message: "Error processing payment" });
  }
};

exports.getPaymentStatus = async (req, res) => {

  try {
    const orderStatus = await getPaymentStatus(req.params.orderId);

    // Update payment status in the database 
    const order = await Payment.findOne({ where:{orderId:req.params.orderId} });
    order.paymentStatus = orderStatus;
    await order.save();   
  } catch (error) {
    console.error("Error fetching payment status:", error.message);
    res.status(500).json({ message: "Error fetching payment status" });
  }
};  
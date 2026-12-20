const {
  createOrder,
  getPaymentStatus,
} = require("../Services/cashfreeService");
const TollFeePayment = require("../models/tollfeepayment");

const collectTollFee = async (req, res) => {
  const {
    plaza,
    vehicleClass,
    plate,
    driverName,
    paymentMethod,
    amount,
    notes,
  } = req.body;
  const orderId = "ORDER-" + Date.now();
  const orderAmount = amount;
  const orderCurrency = "INR";
  const customerID = "1";
  const customerPhone = "9697532999";
  plaza;
  vehicleClass;
  driverName;
  paymentMethod;
  notes;

  try {
    //* Create an order in Cashfree and get the payment session ID
    const paymentSessionId = await createOrder(
      orderId,
      orderAmount,
      orderCurrency,
      customerID,
      customerPhone,
    );

    //* Save payment details to the database
    await TollFeePayment.create({
      plaza,
      vehicleClass,
      plate,
      driverName,
      paymentMethod,
      amount,
      notes,
      paymentStatus: "Pending",
      orderId,
    });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.error("Error processing payment:", error.message);
    res.status(500).json({ message: "Error processing payment" });
  }
};

const getPaymentStatus = async (req, res) => {
  try {
    const orderStatus = await getPaymentStatus(req.params.orderId);

    // Update payment status in the database
    const order = await TollFeePayment.findOne({
      where: { orderId: req.params.orderId },
    });
    order.paymentStatus = orderStatus;
    await order.save();
    res.status(200).json({ sucess: true });
  } catch (error) {
    console.error("Error fetching payment status:", error.message);
    res.status(500).json({ message: "Error fetching payment status" });
  }
};
module.exports = {
  collectTollFee,
  getPaymentStatus,
};

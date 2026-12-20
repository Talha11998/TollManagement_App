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

module.exports = {
  collectTollFee
};

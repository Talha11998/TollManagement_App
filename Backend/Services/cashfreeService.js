const { Cashfree, CFEnvironment } = require("cashfree-pg");

const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  process.env.CASHFREE_APP_ID,
  process.env.CASHFREE_SECRET_KEY,
);

exports.createOrder = async (
  orderId,
  orderAmount,
  orderCurrency = "INR",
  customerID,
  customerPhone,
  customerEmail,
  customerName,
) => {
  try {
    console.log("pashabhai",customerEmail,customerName);
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000);
    const formattedExpiryDate = expiryDate.toISOString();
    const request = {
      order_amount: orderAmount,
      order_currency: orderCurrency,
      order_id: orderId,

      customer_details: {
        customer_id: customerID,
        customer_phone: customerPhone,
        customer_email: customerEmail, // ✅ REQUIRED
        customer_name: customerName, // ✅ REQUIRED
      },

      order_meta: {
        return_url: `https://toll-management-app-lake.vercel.app/payment-status/${orderId}`,
        payment_methods: "cc, upi, nb",
      },

      order_expiry_time: formattedExpiryDate,
    };
    console.log("request", request);

    const response = await cashfree.PGCreateOrder(request);


    return response.data.payment_session_id;
  } catch (error) {
  console.error(
    "Cashfree create order error:",
    error.response?.data || error.message
  );

  throw error;
}
};

exports.getPaymentStatus = async (orderId) => {
  try {
    const response = await cashfree.PGOrderFetchPayments(orderId);
    console.log("ORDER ID:", orderId);
console.log("PAYMENT DATA:", JSON.stringify(response.data, null, 2));
    const transactions = response.data;

    if (!Array.isArray(transactions) || transactions.length === 0) {
      return "Pending";
    }

    if (transactions.some(
      (transaction) => transaction.payment_status === "SUCCESS"
    )) {
      return "Success";
    }

    if (transactions.some(
      (transaction) => transaction.payment_status === "PENDING"
    )) {
      return "Pending";
    }

    return "Failure";

  } catch (error) {
    console.error(
      "Cashfree API error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
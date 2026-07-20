// const { Cashfree, CFEnvironment } = require("cashfree-pg");

//   const cashfree = new Cashfree(CFEnvironment.SANDBOX);

//     exports.createOrder = async (
//       orderId,
//       orderAmount,
//       orderCurrency="IND",
//       customerID,
//       customerPhone
//     ) => {
//       try {

//         const expiryDate = new Date(Date.now() + 60 * 60 * 1000); // 1 hour from now
//         const formattedExpiryDate = expiryDate.toISOString();

//         const request = {
//           order_amount: orderAmount,
//           order_currency: orderCurrency,
//           order_id: orderId,
          
//           customer_details: {
//             customer_id: customerID,  
//             customer_phone: customerPhone,
//           },

//           order_meta: {
//             // "return_url": "https://www.cashfree.com/devstudio/preview/pg/web/checkout?order_id={order_id}",
//             "return_url":"http://localhost:3000/payment-status/"+orderId,
//             payment_methods: "ccc, upi, nb"
//           },
//           order_expiry_time: formattedExpiryDate, //!? Set the valid expiry date
//         };

//         const response = await cashfree.PGCreateOrder(request);
//         return response.data.payment_session_id;
//       } catch (error) {
//         console.error("Error creating order:", error.message);
//       }
//     };
    

//     exports.getPaymentStatus = async (orderId) => {
//       try {
//         const response = await cashfree.PGOrderFetchPayments(orderId);

//         let getOrderResponse = response.data;
//         let orderStatus;

//         if (
//           getOrderResponse.filter(
//             (transaction) => transaction.payment_status === "SUCCESS"
//           ).length > 0
//         ) {
//           orderStatus = "Success"; 
//         } else if (
//           getOrderResponse.filter(
//             (transaction) => transaction.payment_status === "PENDING"
//           ).length > 0
//         ) {
//           orderStatus = "Pending"; 
//         } else {
//           orderStatus = "Failure";
//         }

//         return orderStatus;
        
//       } catch (error) {
//         console.error("Error fetching order status:", error.message);
//       }
//     };

const { Cashfree, CFEnvironment } = require("cashfree-pg");

const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  process.env.CASHFREE_APP_ID,
  process.env.CASHFREE_SECRET_KEY
);

exports.createOrder = async (
  orderId,
  orderAmount,
  orderCurrency = "INR",
  customerID,
  customerPhone,
  customerEmail,
  customerName
) => {
  try {
    const expiryDate = new Date(Date.now() + 60 * 60 * 1000);
    const formattedExpiryDate = expiryDate.toISOString();
    const request = {
      order_amount: orderAmount,
      order_currency: orderCurrency,
      order_id: orderId,

      customer_details: {
        customer_id: customerID,
        customer_phone: customerPhone,
        customer_email: customerEmail,   // ✅ REQUIRED
        customer_name: customerName      // ✅ REQUIRED
      },

      order_meta: {
        return_url: `http://localhost:3000/payment-status/${orderId}`,
        payment_methods: "cc, upi, nb"
      },

      order_expiry_time: formattedExpiryDate,
    };
    console.log("request",request);

    const response = await cashfree.PGCreateOrder(request);

    console.log("Cashfree Response:", response.data);

    return response.data.payment_session_id;

  } catch (error) {
    console.error(
      "Error creating order:",
      error.response?.data || error.message
    );
  }
};

    exports.getPaymentStatus = async (orderId) => {
      try {
        const response = await cashfree.PGOrderFetchPayments(orderId);

        let getOrderResponse = response.data;
        let orderStatus;

        if (
          getOrderResponse.filter(
            (transaction) => transaction.payment_status === "SUCCESS"
          ).length > 0
        ) {
          orderStatus = "Success"; 
        } else if (
          getOrderResponse.filter(
            (transaction) => transaction.payment_status === "PENDING"
          ).length > 0
        ) {
          orderStatus = "Pending"; 
        } else {
          orderStatus = "Failure";
        }

        return orderStatus;
        
      } catch (error) {
        console.error("Error fetching order status:", error.message);
      }
    };
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const PaymentStatus = () => {
  const { orderId } = useParams();
  const [status, setStatus] = useState("Verifying payment...");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        console.log("Checking Order ID:", orderId);

        const token = localStorage.getItem("token");

        const response = await axios.get(
          `https://tollmanagementsystem.vercel.app/payment-status/${orderId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setStatus(response.data.paymentStatus || "Status unavailable");
      } catch (error) {
        console.error(
          "Verification error:",
          error.response?.data || error.message,
        );
        setStatus("Unable to verify payment");
      }
    };

    if (orderId) {
      verifyPayment();
    }
  }, [orderId]);

  return (
    <div>
      <h2>Payment Status</h2>
      <h3>{status}</h3>
    </div>
  );
};

export default PaymentStatus;

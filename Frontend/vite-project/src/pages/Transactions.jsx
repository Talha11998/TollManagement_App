import { useState, useEffect } from "react";
import axios from "axios";
import "./Transactions.css";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const result = await axios.get(
        "https://tollmanagementsystem.vercel.app/transaction",
        {
          headers: {
            Authorization: token,
          },
        },
      );
      console.log(result.data);
      setTransactions(result.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);
  return (
    <div className="page">
      <div className="transaction-card">
        <div className="transaction-header">
          <div>
            <h2>Payment Transactions</h2>
            <p>View and manage your payment history</p>
          </div>

          <div className="transaction-count">
            {transactions.length} Transactions
          </div>
        </div>

        <div className="table-container">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Amount</th>
                <th>Payment Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="4" className="table-message">
                    Loading transactions...
                  </td>
                </tr>
              )}

              {!loading && transactions.length === 0 && (
                <tr>
                  <td colSpan="4" className="table-message">
                    No transactions found.
                  </td>
                </tr>
              )}

              {!loading &&
                transactions.map((d, index) => (
                  <tr key={d.orderId || index}>
                    <td className="order-id">{d.orderId || "-"}</td>

                    <td className="amount">
                      ₹{Number(d.orderAmount || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${
                          d.paymentStatus?.toLowerCase() || "unknown"
                        }`}
                      >
                        <span className="status-dot"></span>
                        {d.paymentStatus || "Unknown"}
                      </span>
                    </td>

                    <td className="date">
                      {d.createdAt
                        ? new Date(d.createdAt).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })
                        : "-"}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Transactions;

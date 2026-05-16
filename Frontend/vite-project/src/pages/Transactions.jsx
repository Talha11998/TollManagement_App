import { useState } from "react";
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
        "http://localhost:3000/transaction",
        {
          headers: {
            Authorization: token,
          },
        }
      );
    console.log(result.data);
      setTransactions(result.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      
      <button className="btn" onClick={fetchTransactions}>
        Click here to view all your transactions
      </button>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>FullName</th>
              <th>Order ID</th>
              <th>Amount</th>
              <th>PaymentStatus</th>
              <th>PassId</th>
              <th>Duration</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="7">Loading...</td>
              </tr>
            )}

            {!loading &&
              transactions.map((d, index) => (
                <tr key={index}>
                  <td>{d.fullname || ""}</td>
                  <td>{d.orderId || ""}</td>
                  <td>₹{d.orderAmount || 0}</td>
                  <td>{d.paymentStatus || ""}</td>
                  <td>{d.passId || "-"}</td>
                  <td>{d.duration || ""}</td>
                  <td>
                    {d.createdAt
                      ? new Date(d.createdAt).toLocaleDateString()
                      : ""}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;
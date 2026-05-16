import { useEffect, useState } from "react";

const API = "http://localhost:3000";

function ReportsDashboard() {
  const [plazas, setPlazas] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [revenue, setRevenue] = useState(0);

  const token = localStorage.getItem("token");

  // ---------- LOAD DATA ----------
  useEffect(() => {
    fetchPlazas();
    fetchTransactions();
    fetchRevenue();
  }, []);

  const fetchPlazas = async () => {
    try {
      const res = await fetch(`${API}/admin/plazas`);
      const data = await res.json();
      setPlazas(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchTransactions = async () => {
    try {
      const res = await fetch(`${API}/admin/transactions`);
      const data = await res.json();
      setTransactions(data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchRevenue = async () => {
    try {
      const res = await fetch(`${API}/admin/dailyrevenue`);
      const data = await res.json();
      setRevenue(data.revenue);
    } catch (err) {
      console.log(err);
    }
  };

  // ---------- EXPORTS ----------
  const downloadFile = (type) => {
    window.open(`${API}/export/${type}`, "_blank");
  };

  return (
    <div className="page">

      <h1 className="title">Reports Dashboard</h1>

      {/* REVENUE CARD */}
      <div className="card">
        <h3>Today's Revenue</h3>
        <p className="revenue">₹ {revenue}</p>
      </div>

      {/* PLAZAS */}
      <div className="section">
        <h2>Plazas</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Location</th>
            </tr>
          </thead>
          <tbody>
            {plazas.map((p, i) => (
              <tr key={i}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* TRANSACTIONS */}
      <div className="section">
        <h2>Transactions</h2>

        <div className="btnRow">
          <button onClick={() => downloadFile("csv")}>Export CSV</button>
          <button onClick={() => downloadFile("excel")}>Export Excel</button>
          <button onClick={() => downloadFile("pdf")}>Export PDF</button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>Plaza</th>
              <th>Vehicle</th>
              <th>Driver</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map((t, i) => (
              <tr key={i}>
                <td>{t.plaza}</td>
                <td>{t.vehicleClass}</td>
                <td>{t.driverName}</td>
                <td>{t.paymentMethod}</td>
                <td>₹{t.amount}</td>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ReportsDashboard;
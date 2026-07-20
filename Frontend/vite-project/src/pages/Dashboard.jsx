import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="page">

      {/* NAVBAR */}
      <div className="navbar">
        <button onClick={() => setOpen(!open)}>☰</button>

        <div className="title">
          TOLL GATE MANAGEMENT SYSTEM - USER DASHBOARD
        </div>

        <button className="btn" onClick={() => (window.location.href = "/user")}>
          Logout
        </button>
      </div>

      {/* SIDE PANEL */}
      <div className={`sidePanel ${open ? "open" : ""}`}>
        <button onClick={() => navigate("/renew")}>Renew Pass</button>
        <button onClick={() => navigate("/transactions")}>
          View My Transactions
        </button>
      </div>

    </div>
  );
}

export default Dashboard;
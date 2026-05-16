import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="page">

      {/* NAVBAR */}
      <div className="navbar">
        <button className="menuBtn" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <div className="title">
          TOLL GATE MANAGEMENT SYSTEM - ADMIN DASHBOARD
        </div>

        <button
          className="logout"
          onClick={() => navigate("/user")}
        >
          Logout
        </button>
      </div>

      {/* SIDE PANEL */}
      <div className={`sidePanel ${open ? "open" : ""}`}>
        <button onClick={() => navigate("/vehicle-tracker")}>
          Track Vehicles
        </button>

        <button onClick={() => navigate("/tariff-rules")}>
          Tariff Rules
        </button>

        <button onClick={() => navigate("/plazas")}>
          View Plazas & Transactions
        </button>
      </div>

    </div>
  );
}

export default AdminDashboard;
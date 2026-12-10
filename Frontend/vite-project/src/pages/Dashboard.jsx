
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/user");
  };

  const menuItems = [
    {
      title: "Renew Pass",
      description:
        "Renew your toll pass quickly and continue your journey without interruptions.",
      icon: "🔄",
      path: "/renew",
      button: "Renew Pass",
      number: "01",
    },
    {
      title: "My Transactions",
      description:
        "View your toll payment history, transaction details and payment records.",
      icon: "📊",
      path: "/transactions",
      button: "View Transactions",
      number: "02",
    },
  ];

  return (
    <div className="user-dashboard">

      {/* SIDEBAR */}
      <aside className={`user-sidebar ${open ? "" : "collapsed"}`}>
        <div className="user-brand">
          <div className="brand-icon">T</div>
          {open && (
            <div>
              <h2>TollFlow</h2>
              <span>SMART TOLL MANAGEMENT</span>
            </div>
          )}
        </div>

        <div className="sidebar-section-label">
          {open && "MAIN MENU"}
        </div>

        <nav className="user-sidebar-nav">
          <button
            className="user-nav-item active"
            onClick={() => navigate("/dashboard")}
            title="Dashboard"
          >
            <span className="nav-icon">⌂</span>
            {open && <span>Dashboard</span>}
          </button>

          <button
            className="user-nav-item"
            onClick={() => navigate("/renew")}
            title="Renew Pass"
          >
            <span className="nav-icon">↻</span>
            {open && <span>Renew Pass</span>}
          </button>

          <button
            className="user-nav-item"
            onClick={() => navigate("/transactions")}
            title="My Transactions"
          >
            <span className="nav-icon">▤</span>
            {open && <span>My Transactions</span>}
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            {open && (
              <>
                <div className="help-icon">?</div>
                <div>
                  <strong>Need assistance?</strong>
                  <p>We're here to help you.</p>
                </div>
              </>
            )}
          </div>

          <button className="user-logout-sidebar" onClick={handleLogout}>
            <span>↪</span>
            {open && "Logout"}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="user-main">

        {/* TOP NAVBAR */}
        <header className="user-navbar">
          <div className="navbar-left">
            <button
              className="sidebar-toggle"
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>

            <div className="breadcrumb">
              <span>Workspace</span>
              <span className="breadcrumb-divider">/</span>
              <strong>Dashboard</strong>
            </div>
          </div>

          <div className="navbar-right">
            <div className="user-status">
              <span className="status-dot"></span>
              User Portal
            </div>

            <div className="user-profile">
              <div className="profile-avatar">U</div>
              <div className="profile-info">
                <strong>User Account</strong>
                <span>Customer</span>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="user-content">

          {/* WELCOME BANNER */}
          <section className="user-welcome">
            <div className="welcome-content">
              <span className="welcome-label">CUSTOMER PORTAL</span>

              <h1>Welcome Back!</h1>

              <p>
                Manage your toll passes and track your transactions
                from one convenient place.
              </p>

              <div className="welcome-actions">
                <button
                  className="welcome-button"
                  onClick={() => navigate("/renew")}
                >
                  Renew Your Pass <span>→</span>
                </button>
              </div>
            </div>

            <div className="welcome-decoration">
              <div className="road-circle">
                <span>🚘</span>
              </div>
              <div className="decoration-line"></div>
            </div>
          </section>

          {/* SECTION HEADING */}
          <div className="section-heading">
            <div>
              <span className="section-eyebrow">QUICK ACCESS</span>
              <h2>Your Services</h2>
              <p>Access your toll management services below.</p>
            </div>
          </div>

          {/* SERVICE CARDS */}
          <section className="user-service-grid">
            {menuItems.map((item) => (
              <div className="user-service-card" key={item.number}>
                <div className="service-card-top">
                  <span className="service-number">{item.number}</span>
                  <div className="service-icon">{item.icon}</div>
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <button
                  className="service-card-button"
                  onClick={() => navigate(item.path)}
                >
                  {item.button}
                  <span>→</span>
                </button>
              </div>
            ))}
          </section>

          {/* INFORMATION PANEL */}
          <section className="user-info-panel">
            <div className="info-icon">✦</div>
            <div>
              <h3>Travel smarter with TollFlow</h3>
              <p>
                Keep your toll pass up to date and review your payment
                records whenever you need them.
              </p>
            </div>
          </section>

          <footer className="user-footer">
            <span>© 2026 TollFlow. All rights reserved.</span>
            <span>Smart Roads. Seamless Journeys.</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;

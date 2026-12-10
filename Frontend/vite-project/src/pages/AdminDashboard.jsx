
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();

  const menuItems = [
    {
      title: "Vehicle Tracking",
      description: "Monitor vehicle movement and toll activity in real time.",
      icon: "🚘",
      route: "/vehicle-tracker",
      tag: "LIVE MONITORING",
      color: "blue",
    },
    {
      title: "Tariff Management",
      description: "Create, manage and update toll pricing rules.",
      icon: "₹",
      route: "/tariff-rules",
      tag: "PRICING CONTROL",
      color: "purple",
    },
    {
      title: "Plazas & Transactions",
      description: "Explore toll plazas and review transaction records.",
      icon: "▤",
      route: "/plazas",
      tag: "OPERATIONS",
      color: "green",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/user");
  };

  return (
    <div className="admin-layout">

      {/* SIDEBAR */}
      <aside className={`admin-sidebar ${open ? "" : "collapsed"}`}>

        <div className="admin-brand">
          <div className="brand-logo">TG</div>

          {open && (
            <div className="brand-text">
              <h2>TOLL<span>FLOW</span></h2>
              <p>MANAGEMENT SYSTEM</p>
            </div>
          )}
        </div>

        <div className="sidebar-label">
          {open && "MAIN MENU"}
        </div>

        <nav className="admin-navigation">
          {menuItems.map((item) => (
            <button
              key={item.route}
              className="sidebar-link"
              onClick={() => navigate(item.route)}
              title={!open ? item.title : ""}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {open && <span>{item.title}</span>}
              {open && <span className="sidebar-arrow">›</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="profile-avatar">A</div>

            {open && (
              <div className="profile-info">
                <strong>Administrator</strong>
                <span>System Admin</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* TOP NAVBAR */}
        <header className="admin-navbar">
          <div className="navbar-left">
            <button
              className="menu-toggle"
              onClick={() => setOpen(!open)}
              aria-label="Toggle sidebar"
            >
              ☰
            </button>

            <div className="navbar-breadcrumb">
              <span>Workspace</span>
              <b>/</b>
              <strong>Admin Dashboard</strong>
            </div>
          </div>

          <div className="navbar-right">
            <div className="system-status">
              <span></span>
              System Dashboard
            </div>

            <button className="logout-button" onClick={handleLogout}>
              <span>↪</span> Logout
            </button>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <div className="admin-content">

          {/* WELCOME */}
          <section className="welcome-section">
            <div>
              <span className="welcome-label">ADMINISTRATION</span>

              <h1>Welcome to your Control Center</h1>

              <p>
                Manage toll operations, monitor vehicles and control
                tariff configurations from one place.
              </p>
            </div>

            <div className="welcome-illustration">
              <div className="illustration-circle">
                <span>🏢</span>
              </div>
            </div>
          </section>

          {/* QUICK ACCESS */}
          <section className="quick-access-section">
            <div className="content-heading">
              <div>
                <span className="content-eyebrow">WORKSPACE</span>
                <h2>Management Modules</h2>
                <p>Choose a module to manage your toll operations.</p>
              </div>

              <span className="module-count">03 MODULES</span>
            </div>

            <div className="module-grid">
              {menuItems.map((item) => (
                <div
                  key={item.route}
                  className="module-card"
                  onClick={() => navigate(item.route)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      navigate(item.route);
                    }
                  }}
                >
                  <div className="module-card-top">
                    <div className={`module-icon ${item.color}`}>
                      {item.icon}
                    </div>

                    <span className="module-arrow">↗</span>
                  </div>

                  <span className="module-tag">{item.tag}</span>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <div className="module-card-footer">
                    <span>Open module</span>
                    <span>→</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* INFORMATION BANNER */}
          <section className="admin-info-banner">
            <div className="info-icon">✦</div>

            <div>
              <h3>Centralized Toll Operations</h3>
              <p>
                Your administration workspace brings vehicle monitoring,
                tariff configuration and toll operations together.
              </p>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="admin-footer">
            <span>© 2026 TOLLFLOW MANAGEMENT SYSTEM</span>
            <span>ADMINISTRATION PORTAL</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

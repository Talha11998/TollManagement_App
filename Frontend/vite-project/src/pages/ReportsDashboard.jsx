
import { useEffect, useMemo, useState } from "react";
import "./ReportsDashboard.css";

const API = "https://tollmanagementsystem.vercel.app";

function ReportsDashboard() {
  const [plazas, setPlazas] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [revenue, setRevenue] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });

  // LOAD DASHBOARD DATA
  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const [plazaRes, transactionRes, revenueRes] = await Promise.all([
          fetch(`${API}/admin/plazas`, { headers: getHeaders() }),
          fetch(`${API}/admin/transactions`, { headers: getHeaders() }),
          fetch(`${API}/admin/dailyrevenue`, { headers: getHeaders() }),
        ]);

        if (!plazaRes.ok || !transactionRes.ok || !revenueRes.ok) {
          throw new Error("Unable to load reports. Please check your API.");
        }

        const plazaData = await plazaRes.json();
        const transactionData = await transactionRes.json();
        const revenueData = await revenueRes.json();

        setPlazas(Array.isArray(plazaData) ? plazaData : []);
        setTransactions(
          Array.isArray(transactionData) ? transactionData : []
        );
        setRevenue(Number(revenueData.revenue) || 0);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // FORMAT CURRENCY
  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  // FORMAT DATE
  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    return isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        });
  };

  // SEARCH TRANSACTIONS
  const filteredTransactions = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return transactions;

    return transactions.filter((t) =>
      [
        t.plaza,
        t.vehicleClass,
        t.driverName,
        t.paymentMethod,
        t.amount,
      ]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [transactions, search]);

  // EXPORT REPORT
  const downloadFile = (type) => {
    window.open(`${API}/api/export/${type}`, "_blank");
  };

  return (
    <div className="reports-page">
      {/* HEADER */}
      <div className="reports-header">
        <div>
          <div className="breadcrumb">
            Dashboard <span>/</span> Reports
          </div>

          <h1>Reports & Analytics</h1>

          <p>
            Monitor toll collections, transactions and plaza performance.
          </p>
        </div>

        <div className="report-date">
          <span className="date-icon">▦</span>
          <div>
            <small>REPORT GENERATED</small>
            <strong>
              {new Date().toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </strong>
          </div>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="reports-error">
          <span>!</span>
          {error}
        </div>
      )}

      {/* REVENUE HERO */}
      <section className="revenue-hero">
        <div className="revenue-content">
          <div className="revenue-label">
            <span className="revenue-icon">₹</span>
            TODAY'S TOTAL REVENUE
          </div>

          <h2>{formatCurrency(revenue)}</h2>

          <p>
            Total toll collection recorded for today.
          </p>
        </div>

        <div className="revenue-decoration">
          <div className="revenue-circle circle-one"></div>
          <div className="revenue-circle circle-two"></div>
          <div className="revenue-symbol">₹</div>
        </div>

        <div className="revenue-footer">
          <span>FINANCIAL OVERVIEW</span>
          <span className="live-indicator">
            <i></i> Dashboard data
          </span>
        </div>
      </section>

      {/* SUMMARY CARDS */}
      <section className="report-stats">
        <div className="report-stat-card">
          <div className="stat-top">
            <div className="stat-icon purple">▦</div>
            <span className="stat-caption">INFRASTRUCTURE</span>
          </div>

          <h3>{plazas.length}</h3>
          <p>Total Toll Plazas</p>
          <div className="stat-bottom">
            Registered toll locations
          </div>
        </div>

        <div className="report-stat-card">
          <div className="stat-top">
            <div className="stat-icon blue">⇄</div>
            <span className="stat-caption">ACTIVITY</span>
          </div>

          <h3>{transactions.length.toLocaleString("en-IN")}</h3>
          <p>Total Transactions</p>
          <div className="stat-bottom">
            Recorded transactions
          </div>
        </div>

        <div className="report-stat-card">
          <div className="stat-top">
            <div className="stat-icon green">₹</div>
            <span className="stat-caption">COLLECTION</span>
          </div>

          <h3>{formatCurrency(revenue)}</h3>
          <p>Today's Collection</p>
          <div className="stat-bottom">
            Revenue generated today
          </div>
        </div>
      </section>

      {/* PLAZA SECTION */}
      <section className="report-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">INFRASTRUCTURE</span>
            <h2>Toll Plazas</h2>
            <p>Overview of registered toll collection locations.</p>
          </div>

          <span className="count-badge">
            {plazas.length} Locations
          </span>
        </div>

        <div className="report-table-wrapper">
          <table className="report-table">
            <thead>
              <tr>
                <th>PLAZA ID</th>
                <th>PLAZA NAME</th>
                <th>LOCATION</th>
                <th>TYPE</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    Loading plaza information...
                  </td>
                </tr>
              ) : plazas.length === 0 ? (
                <tr>
                  <td colSpan="4" className="table-message">
                    No toll plazas found.
                  </td>
                </tr>
              ) : (
                plazas.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <span className="id-label">#{p.id}</span>
                    </td>
                    <td className="primary-cell">{p.name || "—"}</td>
                    <td>{p.location || "—"}</td>
                    <td>
                      <span className="plaza-tag">Toll Plaza</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* TRANSACTION SECTION */}
      <section className="report-section transaction-section">
        <div className="section-heading transaction-heading">
          <div>
            <span className="section-eyebrow">FINANCIAL RECORDS</span>
            <h2>Transaction History</h2>
            <p>Review and export your toll payment records.</p>
          </div>

          <div className="export-actions">
            <button
              className="export-btn csv-btn"
              onClick={() => downloadFile("csv")}
            >
              <span>↓</span> CSV
            </button>

            <button
              className="export-btn excel-btn"
              onClick={() => downloadFile("excel")}
            >
              <span>▤</span> Excel
            </button>

            <button
              className="export-btn pdf-btn"
              onClick={() => downloadFile("pdf")}
            >
              <span>↓</span> PDF
            </button>
          </div>
        </div>

        {/* SEARCH AND TABLE INFO */}
        <div className="table-toolbar">
          <div className="transaction-search">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search plaza, vehicle, driver or payment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="record-count">
            Showing <strong>{filteredTransactions.length}</strong> of{" "}
            <strong>{transactions.length}</strong> records
          </div>
        </div>

        {/* TRANSACTION TABLE */}
        <div className="report-table-wrapper">
          <table className="report-table transaction-table">
            <thead>
              <tr>
                <th>PLAZA</th>
                <th>VEHICLE CLASS</th>
                <th>DRIVER</th>
                <th>PAYMENT METHOD</th>
                <th>AMOUNT</th>
                <th>DATE & TIME</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    Loading transactions...
                  </td>
                </tr>
              ) : filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-message">
                    {search
                      ? "No transactions match your search."
                      : "No transactions available."}
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((t, i) => (
                  <tr key={t.id || i}>
                    <td className="primary-cell">{t.plaza || "—"}</td>

                    <td>
                      <span className="vehicle-tag">
                        {t.vehicleClass || "—"}
                      </span>
                    </td>

                    <td>{t.driverName || "—"}</td>

                    <td>
                      <span className="payment-tag">
                        {t.paymentMethod || "—"}
                      </span>
                    </td>

                    <td className="amount-cell">
                      {formatCurrency(t.amount)}
                    </td>

                    <td className="date-cell">
                      {formatDate(t.createdAt)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          <span>
            <i></i> Transaction records
          </span>
          <span>All amounts displayed in INR</span>
        </div>
      </section>

      <div className="reports-footer">
        <span>© 2026 Toll Management System</span>
        <span>Reports & Analytics</span>
      </div>
    </div>
  );
}

export default ReportsDashboard;

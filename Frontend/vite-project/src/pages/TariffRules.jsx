import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./TariffRules.css";

const API_URL = "https://tollmanagementsystem.vercel.app/api/tariff-rules";

const initialForm = {
  vehicle_class: "",
  plaza_id: "",
  start_time: "",
  end_time: "",
  day_type: "Any",
  base_rate: "",
};

function TariffRules() {
  const [rules, setRules] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialForm);

  const [search, setSearch] = useState("");
  const [dayFilter, setDayFilter] = useState("All");
  const [vehicleFilter, setVehicleFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch tariff rules
  const loadTariffRules = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.get(API_URL);
      setRules(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Unable to load tariff rules."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTariffRules();
  }, []);

  // Normalize time for HTML time input
  const formatTime = (time) => {
    return time ? String(time).slice(0, 5) : "";
  };

  // Edit rule
  const handleEdit = (rule) => {
    setEditingId(rule.id);

    setFormData({
      vehicle_class: rule.vehicle_class || "",
      plaza_id: rule.plaza_id ?? "",
      start_time: formatTime(rule.start_time),
      end_time: formatTime(rule.end_time),
      day_type: rule.day_type || "Any",
      base_rate: rule.base_rate ?? "",
    });
  };

  // Cancel edit
  const handleCancel = () => {
    setEditingId(null);
    setFormData(initialForm);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Save updated tariff
  const handleSave = async (id) => {
    if (
      !formData.vehicle_class.trim() ||
      formData.plaza_id === "" ||
      !formData.start_time ||
      !formData.end_time ||
      formData.base_rate === "" ||
      Number(formData.base_rate) < 0
    ) {
      alert("Please enter valid values in all fields.");
      return;
    }

    try {
      setSaving(true);

      await axios.put(`${API_URL}/${id}`, {
        ...formData,
        plaza_id: Number(formData.plaza_id),
        base_rate: Number(formData.base_rate),
      });

      setEditingId(null);
      setFormData(initialForm);

      await loadTariffRules();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Unable to update tariff rule."
      );
    } finally {
      setSaving(false);
    }
  };

  // Unique vehicle classes
  const vehicleClasses = useMemo(
    () => [...new Set(rules.map((r) => r.vehicle_class).filter(Boolean))],
    [rules]
  );

  // Filter rules
  const filteredRules = useMemo(() => {
    return rules.filter((rule) => {
      const searchMatch =
        rule.vehicle_class?.toLowerCase().includes(search.toLowerCase()) ||
        String(rule.plaza_id).includes(search);

      const dayMatch =
        dayFilter === "All" || rule.day_type === dayFilter;

      const vehicleMatch =
        vehicleFilter === "All" ||
        rule.vehicle_class === vehicleFilter;

      return searchMatch && dayMatch && vehicleMatch;
    });
  }, [rules, search, dayFilter, vehicleFilter]);

  // Dashboard statistics
  const averageRate = rules.length
    ? rules.reduce((sum, rule) => sum + Number(rule.base_rate || 0), 0) /
      rules.length
    : 0;

  const stats = [
    {
      label: "Total Tariff Rules",
      value: rules.length,
      icon: "▤",
      color: "blue",
      detail: "Configured pricing rules",
    },
    {
      label: "Vehicle Classes",
      value: vehicleClasses.length,
      icon: "🚘",
      color: "purple",
      detail: "Registered categories",
    },
    {
      label: "Active Plazas",
      value: new Set(rules.map((r) => r.plaza_id)).size,
      icon: "⌖",
      color: "orange",
      detail: "Unique plaza IDs",
    },
    {
      label: "Average Base Rate",
      value: `₹${averageRate.toFixed(2)}`,
      icon: "₹",
      color: "green",
      detail: "Across all tariff rules",
    },
  ];

  const getDayClass = (day) => {
    if (day === "Weekday") return "weekday";
    if (day === "Weekend") return "weekend";
    return "anyday";
  };

  return (
    <div className="tariff-page">

      {/* HEADER */}
      <div className="tariff-header">
        <div>
          <div className="tariff-breadcrumb">
            Dashboard <span>/</span> Configuration <span>/</span> Tariff Rules
          </div>

          <h1>Tariff Management</h1>

          <p>
            Manage vehicle pricing, plaza rates and time-based tariff policies.
          </p>
        </div>

        <div className="header-right">
          <div className="system-status">
            <span className="status-dot"></span>
            Pricing Configuration
          </div>

          <button
            className="refresh-btn"
            onClick={loadTariffRules}
            disabled={loading}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="tariff-stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className={`stat-icon ${stat.color}`}>
              {stat.icon}
            </div>

            <div className="stat-content">
              <span>{stat.label}</span>
              <h2>{stat.value}</h2>
              <small>{stat.detail}</small>
            </div>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT */}
      <div className="tariff-panel">

        <div className="panel-heading">
          <div>
            <h2>Tariff Rules</h2>
            <p>
              View and manage your configured pricing structure.
            </p>
          </div>

          <div className="rule-count">
            {filteredRules.length} Rules Found
          </div>
        </div>

        {/* FILTERS */}
        <div className="tariff-filters">

          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search vehicle class or plaza ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={vehicleFilter}
            onChange={(e) => setVehicleFilter(e.target.value)}
          >
            <option value="All">All Vehicle Classes</option>
            {vehicleClasses.map((vehicle) => (
              <option key={vehicle} value={vehicle}>
                {vehicle}
              </option>
            ))}
          </select>

          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
          >
            <option value="All">All Day Types</option>
            <option value="Weekday">Weekday</option>
            <option value="Weekend">Weekend</option>
            <option value="Any">Any Day</option>
          </select>
        </div>

        {/* TABLE */}
        <div className="tariff-table-wrapper">
          <table className="tariff-table">
            <thead>
              <tr>
                <th>VEHICLE CLASS</th>
                <th>PLAZA ID</th>
                <th>START TIME</th>
                <th>END TIME</th>
                <th>DAY TYPE</th>
                <th>BASE RATE</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="table-message">
                    <div className="loading-spinner"></div>
                    Loading tariff rules...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td colSpan="7" className="table-message error-message">
                    {error}
                    <button onClick={loadTariffRules}>Retry</button>
                  </td>
                </tr>
              ) : filteredRules.length === 0 ? (
                <tr>
                  <td colSpan="7" className="table-message">
                    <div className="empty-icon">▤</div>
                    <strong>No tariff rules found</strong>
                    <p>Try changing your search or filters.</p>
                  </td>
                </tr>
              ) : (
                filteredRules.map((rule) => {
                  const isEditing = editingId === rule.id;

                  return (
                    <tr key={rule.id} className={isEditing ? "editing-row" : ""}>

                      <td>
                        {isEditing ? (
                          <input
                            className="table-input"
                            name="vehicle_class"
                            value={formData.vehicle_class}
                            onChange={handleChange}
                          />
                        ) : (
                          <div className="vehicle-cell">
                            <span className="vehicle-icon">🚗</span>
                            <strong>{rule.vehicle_class}</strong>
                          </div>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="table-input"
                            type="number"
                            min="1"
                            name="plaza_id"
                            value={formData.plaza_id}
                            onChange={handleChange}
                          />
                        ) : (
                          <span className="plaza-id">
                            #{rule.plaza_id}
                          </span>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="table-input time-input"
                            type="time"
                            name="start_time"
                            value={formData.start_time}
                            onChange={handleChange}
                          />
                        ) : (
                          <span className="time-value">
                            {formatTime(rule.start_time)}
                          </span>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="table-input time-input"
                            type="time"
                            name="end_time"
                            value={formData.end_time}
                            onChange={handleChange}
                          />
                        ) : (
                          <span className="time-value">
                            {formatTime(rule.end_time)}
                          </span>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <select
                            className="table-input"
                            name="day_type"
                            value={formData.day_type}
                            onChange={handleChange}
                          >
                            <option value="Weekday">Weekday</option>
                            <option value="Weekend">Weekend</option>
                            <option value="Any">Any</option>
                          </select>
                        ) : (
                          <span className={`day-badge ${getDayClass(rule.day_type)}`}>
                            <span className="badge-dot"></span>
                            {rule.day_type}
                          </span>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <input
                            className="table-input rate-input"
                            type="number"
                            min="0"
                            step="0.01"
                            name="base_rate"
                            value={formData.base_rate}
                            onChange={handleChange}
                          />
                        ) : (
                          <strong className="rate-value">
                            ₹{Number(rule.base_rate).toFixed(2)}
                          </strong>
                        )}
                      </td>

                      <td>
                        {isEditing ? (
                          <div className="action-buttons">
                            <button
                              className="save-btn"
                              disabled={saving}
                              onClick={() => handleSave(rule.id)}
                            >
                              {saving ? "Saving..." : "✓ Save"}
                            </button>

                            <button
                              className="cancel-btn"
                              disabled={saving}
                              onClick={handleCancel}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(rule)}
                          >
                            ✎ Edit
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}
        <div className="table-footer">
          <span>
            Showing <strong>{filteredRules.length}</strong> of{" "}
            <strong>{rules.length}</strong> tariff rules
          </span>

          <span className="footer-info">
            Last refreshed manually or after saving
          </span>
        </div>
      </div>

      {/* INFORMATION */}
      <div className="tariff-info">
        <div className="info-icon">i</div>
        <div>
          <strong>Tariff Configuration Information</strong>
          <p>
            Changes to tariff rules affect the pricing configuration used
            by your toll management system. Verify the vehicle class,
            plaza, time window and base rate before saving.
          </p>
        </div>
      </div>

    </div>
  );
}

export default TariffRules;

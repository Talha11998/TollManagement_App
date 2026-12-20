import { useEffect, useState } from "react";
import "./Tollcollect.css";
import { useNavigate } from "react-router-dom";

const suggested = { 1: 20, 2: 60, 3: 150, 4: 320 };

const vehicleClasses = [
  { value: "1", label: "Car / Jeep", icon: "🚗" },
  { value: "2", label: "Truck", icon: "🚛" },
  { value: "3", label: "Bus", icon: "🚌" },
  { value: "4", label: "Bike", icon: "🏍️" },
];

function TollCollect() {
  const [form, setForm] = useState({
    plaza: "",
    vehicleClass: "",
    plate: "",
    driverName: "",
    paymentMethod: "",
    amount: "",
    notes: "",
  });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/stafflogin", { replace: true });
  };

  const [preview, setPreview] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setPreview({
      ...form,
      time: new Date().toLocaleString(),
    });
  }, [form]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "vehicleClass") {
      setForm((prev) => ({
        ...prev,
        vehicleClass: value,
        amount: suggested[value] ?? "",
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.plaza ||
      !form.vehicleClass ||
      !form.plate ||
      !form.driverName ||
      !form.paymentMethod ||
      !form.amount
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const res = await fetch(
        "https://tollmanagementsystem.vercel.app/collecttoll",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify(form),
        },
      );

      const data = await res.json();
      console.log("data", data);

      if (!res.ok) {
        throw new Error(data.message || "Payment request failed");
      }

      if (!data.paymentSessionId) {
        throw new Error("Payment session ID was not returned by server.");
      }

      const cashfree = window.Cashfree({ mode: "sandbox" });

      await cashfree.checkout({
        paymentSessionId: data.paymentSessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.error("Payment error:", err);
      alert(err.message || "Unable to process payment.");
    } finally {
      setLoading(false);
    }
  };

  const selectedVehicle = vehicleClasses.find(
    (v) => v.value === form.vehicleClass,
  );

  return (
    <div className="toll-page">
      <div className="toll-header">
        <div>
          <span className="toll-eyebrow">TOLL PLAZA MANAGEMENT</span>
          <h1>Collect Toll Payment</h1>
          <p>Enter vehicle details and process toll collection securely.</p>
        </div>

        <div className="header-actions">
          <div className="secure-label">
            <span>●</span> Secure Collection
          </div>

          <button type="button" className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="toll-layout">
        {/* FORM */}
        <section className="toll-form-card">
          <div className="section-heading">
            <div className="heading-icon">₹</div>
            <div>
              <h2>Payment Details</h2>
              <p>Fields marked with * are mandatory</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-section">
              <h3>
                <span>01</span> Plaza Information
              </h3>

              <label>
                Toll Plaza <b>*</b>
              </label>
              <select name="plaza" value={form.plaza} onChange={handleChange}>
                <option value="">Select toll plaza</option>
                <option value="Hyderabad Plaza">Hyderabad Plaza</option>
                <option value="Kurnool Plaza">Kurnool Plaza</option>
                <option value="Anantapur Plaza">Anantapur Plaza</option>
              </select>
            </div>

            <div className="form-section">
              <h3>
                <span>02</span> Vehicle Information
              </h3>

              <label>
                Vehicle Class <b>*</b>
              </label>
              <div className="vehicle-options">
                {vehicleClasses.map((vehicle) => (
                  <button
                    type="button"
                    key={vehicle.value}
                    className={
                      form.vehicleClass === vehicle.value
                        ? "vehicle-option selected"
                        : "vehicle-option"
                    }
                    onClick={() =>
                      handleChange({
                        target: {
                          name: "vehicleClass",
                          value: vehicle.value,
                        },
                      })
                    }
                  >
                    <span>{vehicle.icon}</span>
                    {vehicle.label}
                  </button>
                ))}
              </div>

              <div className="form-grid">
                <div>
                  <label>
                    Vehicle Registration Number <b>*</b>
                  </label>
                  <input
                    name="plate"
                    value={form.plate}
                    onChange={handleChange}
                    placeholder="e.g. TS09AB1234"
                  />
                </div>

                <div>
                  <label>
                    Driver Name <b>*</b>
                  </label>
                  <input
                    name="driverName"
                    value={form.driverName}
                    onChange={handleChange}
                    placeholder="Enter driver name"
                  />
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3>
                <span>03</span> Payment Information
              </h3>

              <div className="form-grid">
                <div>
                  <label>
                    Payment Method <b>*</b>
                  </label>
                  <select
                    name="paymentMethod"
                    value={form.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="">Select payment method</option>
                    <option value="cash">Cash</option>
                    <option value="upi">UPI</option>
                    <option value="card">Debit / Credit Card</option>
                    <option value="tag">FASTag</option>
                  </select>
                </div>

                <div>
                  <label>
                    Toll Amount (₹) <b>*</b>
                  </label>
                  <input
                    type="number"
                    name="amount"
                    min="1"
                    value={form.amount}
                    onChange={handleChange}
                    placeholder="Enter amount"
                  />
                </div>
              </div>

              <label>Additional Notes</label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Add remarks if required..."
                rows="3"
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="reset-btn"
                onClick={() =>
                  setForm({
                    plaza: "",
                    vehicleClass: "",
                    plate: "",
                    driverName: "",
                    paymentMethod: "",
                    amount: "",
                    notes: "",
                  })
                }
              >
                Reset Form
              </button>

              <button type="submit" className="collect-btn" disabled={loading}>
                {loading ? "Processing..." : "Collect Payment →"}
              </button>
            </div>
          </form>
        </section>

        {/* RECEIPT PREVIEW */}
        <aside className="receipt-card">
          <div className="receipt-top">
            <div className="receipt-symbol">₹</div>
            <span>LIVE PREVIEW</span>
            <h2>Payment Receipt</h2>
            <p>Review collection information</p>
          </div>

          <div className="receipt-vehicle">
            <span>{selectedVehicle?.icon || "🚘"}</span>
            <div>
              <small>VEHICLE NUMBER</small>
              <h3>{preview.plate || "TS00XX0000"}</h3>
            </div>
          </div>

          <div className="receipt-details">
            <div>
              <span>Toll Plaza</span>
              <strong>{preview.plaza || "—"}</strong>
            </div>
            <div>
              <span>Driver Name</span>
              <strong>{preview.driverName || "—"}</strong>
            </div>
            <div>
              <span>Vehicle Class</span>
              <strong>{selectedVehicle?.label || "—"}</strong>
            </div>
            <div>
              <span>Payment Method</span>
              <strong>{preview.paymentMethod?.toUpperCase() || "—"}</strong>
            </div>
            <div>
              <span>Date & Time</span>
              <strong>{preview.time || "—"}</strong>
            </div>
          </div>

          <div className="receipt-total">
            <span>Total Toll Amount</span>
            <h1>₹{Number(preview.amount || 0).toFixed(2)}</h1>
          </div>

          <div className="receipt-footer">
            <span>✓</span>
            <p>Payment details will be processed securely.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TollCollect;

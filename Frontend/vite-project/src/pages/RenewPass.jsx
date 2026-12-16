
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./RenewPass.css";

function RenewPass() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    passId: "",
    name: "",
    vehicleNumber: "",
    duration: "",
    payment: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const renewPass = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.passId || !form.name || !form.vehicleNumber ||
        !form.duration || !form.payment) {
      setError("Please complete all fields before proceeding.");
      return;
    }

    if (Number(form.payment) <= 0) {
      setError("Please enter a valid payment amount.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const renewaldetails = {
        passId: form.passId,
        fullname: form.name,
        vehicle_no: form.vehicleNumber,
        duration: form.duration,
        amount: form.payment,
      };

      const response = await fetch("https://tollmanagementsystem.vercel.app/renewal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(renewaldetails),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to initiate renewal.");
      }

      if (!data.paymentSessionId) {
        throw new Error("Payment session was not received from the server.");
      }

      if (!window.Cashfree) {
        throw new Error("Cashfree checkout SDK is not loaded.");
      }

      const cashfree = window.Cashfree({
        mode: "sandbox",
      });

      await cashfree.checkout({
        paymentSessionId: data.paymentSessionId,
        redirectTarget: "_self",
      });

    } catch (err) {
      console.error("Renewal error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="renew-page">

      {/* TOP NAVBAR */}
      <header className="renew-navbar">
        <div className="renew-brand">
          <div className="renew-brand-icon">T</div>
          <div>
            <h2>TollFlow</h2>
            <span>SMART TOLL MANAGEMENT</span>
          </div>
        </div>

        <button
          className="renew-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <span>←</span> Back to Dashboard
        </button>
      </header>

      {/* MAIN CONTENT */}
      <main className="renew-content">

        {/* PAGE HEADING */}
        <div className="renew-heading">
          <span className="renew-eyebrow">CUSTOMER SERVICES</span>
          <h1>Toll Pass Renewal</h1>
          <p>
            Extend your toll pass validity with a simple and secure
            renewal process.
          </p>
        </div>

        <div className="renew-layout">

          {/* LEFT INFORMATION PANEL */}
          <section className="renew-info-panel">
            <div className="renew-info-content">
              <span className="renew-info-label">STAY ON THE MOVE</span>

              <h2>Your journey<br />continues with us.</h2>

              <p>
                Renew your toll pass and enjoy a smoother travel
                experience without unnecessary interruptions.
              </p>

              <div className="renew-benefits">
                <div>
                  <span className="benefit-check">✓</span>
                  <span>Simple renewal process</span>
                </div>
                <div>
                  <span className="benefit-check">✓</span>
                  <span>Secure online payment</span>
                </div>
                <div>
                  <span className="benefit-check">✓</span>
                  <span>Convenient pass management</span>
                </div>
              </div>
            </div>

            <div className="renew-info-decoration">
              <div className="renew-car-circle">🚘</div>
              <div className="renew-road-line"></div>
            </div>

            <div className="renew-info-footer">
              TOLLFLOW · SMARTER TRAVEL
            </div>
          </section>

          {/* RENEWAL FORM */}
          <section className="renew-form-card">

            <div className="renew-form-heading">
              <div>
                <span className="form-step-label">RENEWAL DETAILS</span>
                <h2>Pass Information</h2>
                <p>Enter your details to continue.</p>
              </div>

              <div className="renew-form-icon">↻</div>
            </div>

            <form onSubmit={renewPass}>

              <div className="renew-field">
                <label>Pass ID</label>
                <input
                  name="passId"
                  placeholder="Enter your pass ID"
                  value={form.passId}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="renew-field">
                <label>Full Name</label>
                <input
                  name="name"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="renew-field">
                <label>Vehicle Registration Number</label>
                <input
                  name="vehicleNumber"
                  placeholder="e.g. TS09AB1234"
                  value={form.vehicleNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="renew-field">
                <label>Renewal Duration</label>
                <select
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select renewal duration</option>
                  <option value="1">1 Month</option>
                  <option value="3">3 Months</option>
                  <option value="6">6 Months</option>
                  <option value="12">12 Months</option>
                </select>
              </div>

              <div className="renew-field">
                <label>Payment Amount (₹)</label>
                <div className="renew-amount-input">
                  <span>₹</span>
                  <input
                    type="number"
                    name="payment"
                    placeholder="Enter amount"
                    min="1"
                    step="0.01"
                    value={form.payment}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="renew-error">
                  <span>!</span>
                  {error}
                </div>
              )}

              <div className="renew-payment-note">
                <span>🔒</span>
                <p>
                  You will be redirected to Cashfree's secure checkout
                  to complete your payment.
                </p>
              </div>

              <button
                type="submit"
                className="renew-submit-button"
                disabled={loading}
              >
                {loading ? "Processing..." : "Proceed to Payment"}
                {!loading && <span>→</span>}
              </button>

            </form>

            <div className="renew-secure-footer">
              <span>SECURE PAYMENT</span>
              <span>POWERED BY CASHFREE</span>
            </div>

          </section>
        </div>

        <footer className="renew-footer">
          <span>© 2026 TollFlow. All rights reserved.</span>
          <span>Smart Roads. Seamless Journeys.</span>
        </footer>

      </main>
    </div>
  );
}

export default RenewPass;

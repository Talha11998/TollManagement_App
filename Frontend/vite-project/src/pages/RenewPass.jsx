import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { load } from "@cashfreepayments/cashfree-js";
import axios from "axios";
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
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const renewPass = async (e) => {
    e.preventDefault();
    setError("");
    console.log("form", form);
    if (
      !form.passId.trim() ||
      !form.name.trim() ||
      !form.vehicleNumber.trim() ||
      !form.duration ||
      !form.payment
    ) {
      setError("Please complete all fields.");
      return;
    }

    const amount = Number(form.payment);

    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Please enter a valid payment amount.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before renewing your pass.");
      return;
    }

    const renewalDetails = {
      passId: form.passId.trim(),
      fullname: form.name.trim(),
      vehicleNumber: form.vehicleNumber.trim(),
      duration: Number(form.duration),
      amount,
    };

    console.log("RENEWAL REQUEST:", renewalDetails);

    try {
      setLoading(true);

      // STEP 1: Send renewal details to backend
      console.log("Calling renewal API...");

      const response = await axios.post(
        "https://tollmanagementsystem.vercel.app/renewal",
        renewalDetails,
        {
          headers: {
            Authorization: token,
            "Content-Type": "application/json",
          },
        },
      );

      console.log("BACKEND RESPONSE:", response.data);

      const { paymentSessionId, orderId } = response.data;

      if (!paymentSessionId || !orderId) {
        throw new Error("Payment session or order ID missing.");
      }

      // STEP 2: Initialize Cashfree frontend SDK
      console.log("Initializing Cashfree...");

      const cashfree = await load({
        mode: "sandbox",
      });

      if (!cashfree) {
        throw new Error("Cashfree initialization failed.");
      }

      // STEP 3: Open Cashfree checkout
      console.log("Opening Cashfree checkout...");

      await cashfree.checkout({
        paymentSessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.error("RENEWAL ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Unable to process renewal.";

      setError(message);
      setLoading(false);
    }
  };

  return (
    <div className="renew-page">
      <header className="renew-navbar">
        <div className="renew-brand">
          <div className="renew-brand-icon">T</div>
          <div>
            <h2>TollFlow</h2>
            <span>SMART TOLL MANAGEMENT</span>
          </div>
        </div>

        <button
          type="button"
          className="renew-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <span>←</span> Back to Dashboard
        </button>
      </header>

      <main className="renew-content">
        <div className="renew-heading">
          <span className="renew-eyebrow">CUSTOMER SERVICES</span>
          <h1>Toll Pass Renewal</h1>
          <p>
            Extend your toll pass validity with a simple and secure renewal
            process.
          </p>
        </div>

        <div className="renew-layout">
          <section className="renew-info-panel">
            <div className="renew-info-content">
              <span className="renew-info-label">STAY ON THE MOVE</span>

              <h2>
                Your journey
                <br />
                continues with us.
              </h2>

              <p>
                Renew your toll pass and enjoy a smoother travel experience
                without unnecessary interruptions.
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

            <div className="renew-info-footer">TOLLFLOW · SMARTER TRAVEL</div>
          </section>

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
                  type="text"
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
                  type="text"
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
                  type="text"
                  name="vehicleNumber"
                  placeholder="e.g. TS09AB1234"
                  value={form.vehicleNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="renew-field">
                {/* RENEWAL DURATION */}
                <div className="renew-field">
                  <label htmlFor="duration">Renewal Duration</label>

                  <select
                    id="duration"
                    name="duration"
                    value={form.duration}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Duration</option>
                    <option value="1">1 Month</option>
                    <option value="3">3 Months</option>
                    <option value="6">6 Months</option>
                    <option value="12">12 Months</option>
                  </select>
                </div>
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
                  You will be redirected to Cashfree's secure checkout to
                  complete your payment.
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

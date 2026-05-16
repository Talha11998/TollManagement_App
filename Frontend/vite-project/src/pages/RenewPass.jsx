import { useState } from "react";

function RenewPass() {
  const [form, setForm] = useState({
    passId: "",
    name: "",
    vehicleNumber: "",
    duration: "",
    payment: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const renewPass = async (e) => {
    e.preventDefault();

    const renewaldetails = {
      passId: form.passId,
      fullname: form.name,
      vehicle_no: form.vehicleNumber,
      duration: form.duration,
      amount: form.payment,
    };

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:3000/renewal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(renewaldetails),
      });

      const data = await response.json();

      const paymentSessionId = data.paymentSessionId;

      const cashfree = window.Cashfree({
        mode: "sandbox",
      });

      let checkoutOptions = {
        paymentSessionId,
        redirectTarget: "_self",
      };

      await cashfree.checkout(checkoutOptions);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div style={styles.page}>
      
      <div style={styles.container}>
        <h2>Toll Pass Renewal</h2>

        <form onSubmit={renewPass} style={styles.form}>
          
          <input
            name="passId"
            placeholder="Pass ID"
            value={form.passId}
            onChange={handleChange}
          />

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            name="vehicleNumber"
            placeholder="Vehicle Number"
            value={form.vehicleNumber}
            onChange={handleChange}
          />

          <select
            name="duration"
            value={form.duration}
            onChange={handleChange}
          >
            <option value="">Select duration</option>
            <option value="1">1 Month</option>
            <option value="3">3 Months</option>
            <option value="6">6 Months</option>
            <option value="12">12 Months</option>
          </select>

          <input
            type="number"
            name="payment"
            placeholder="Payment Amount"
            value={form.payment}
            onChange={handleChange}
          />

          <button type="submit" style={styles.button}>
            Renew Pass
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f4f4",
  },

  container: {
    background: "#fff",
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  button: {
    padding: "12px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },

  
};

export default RenewPass;
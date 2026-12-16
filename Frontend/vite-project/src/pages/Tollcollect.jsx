import { useEffect, useState } from "react";

const suggested = { 1: 20, 2: 60, 3: 150, 4: 320 };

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

  const [preview, setPreview] = useState({});

  useEffect(() => {
    setPreview({
      ...form,
      time: new Date().toLocaleString(),
    });
  }, [form]);

  const handleChange = (e) => {
    let { name, value } = e.target;

    // auto-fill amount
    if (name === "vehicleClass" && suggested[value]) {
      setForm((prev) => ({
        ...prev,
        vehicleClass: value,
        amount: suggested[value],
      }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token1 = localStorage.getItem("token1");

      const res = await fetch("https://tollmanagementsystem.vercel.app/collecttoll", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token1,
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      const cashfree = window.Cashfree({ mode: "sandbox" });

      await cashfree.checkout({
        paymentSessionId: data.paymentSessionId,
        redirectTarget: "_self",
      });
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div style={styles.container}>
      
      {/* LEFT FORM */}
      <div style={styles.card}>
        <h2>Collect Toll Payment</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          <select name="plaza" onChange={handleChange}>
            <option value="">Select Plaza</option>
            <option>Hyderabad Plaza</option>
            <option>Kurnool Plaza</option>
            <option>Anantapur Plaza</option>
          </select>

          <select name="vehicleClass" onChange={handleChange}>
            <option value="">Vehicle Class</option>
            <option value="1">Car</option>
            <option value="2">Truck</option>
            <option value="3">Bus</option>
            <option value="4">Bike</option>
          </select>

          <input
            name="plate"
            placeholder="Plate Number"
            onChange={handleChange}
          />

          <input
            name="driverName"
            placeholder="Driver Name"
            onChange={handleChange}
          />

          <select name="paymentMethod" onChange={handleChange}>
            <option value="">Payment Method</option>
            <option value="cash">Cash</option>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="tag">FASTag</option>
          </select>

          <input
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
          />

          <textarea
            name="notes"
            placeholder="Notes"
            onChange={handleChange}
          />

          <button type="submit">Collect Payment</button>
        </form>
      </div>

      {/* RIGHT PREVIEW */}
      <div style={styles.preview}>
        <h3>Receipt Preview</h3>

        <p>Plaza: {preview.plaza || "-"}</p>
        <p>Plate: {preview.plate || "-"}</p>
        <p>Class: {preview.vehicleClass || "-"}</p>
        <p>Method: {preview.paymentMethod || "-"}</p>
        <p>Amount: ₹{preview.amount || 0}</p>
        <p>Time: {preview.time}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "20px",
    padding: "30px",
    background: "#0f1724",
    minHeight: "100vh",
    color: "white",
  },

  card: {
    flex: 1,
    background: "#111827",
    padding: "20px",
    borderRadius: "12px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  preview: {
    width: "300px",
    background: "#111827",
    padding: "20px",
    borderRadius: "12px",
  },
};

export default TollCollect;
import { useState } from "react";
import "./ContactUs.css";

function ContactUs() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // You can send to backend here
    console.log("Contact Form Data:", form);

    alert("Message sent successfully!");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="contact-container">

      {/* HEADER */}
      <div className="contact-header">
        <h1>Contact Toll Road Authority</h1>
        <p>
          For inquiries, toll fee disputes, or technical support, reach out to us below.
        </p>
      </div>

      {/* INFO CARDS */}
      <div className="contact-info">

        <div className="contact-card">
          <h3>📍 Address</h3>
          <p>Toll Road Authority - Hyderabad Expressway</p>
          <p>Plot No. 12, Highway Plaza Road, Hyderabad, India</p>
        </div>

        <div className="contact-card">
          <h3>📞 Helpline</h3>
          <p>General Queries: +91-98765-43210</p>
          <p>Technical Support: +91-91234-56789</p>
          <p>Email: support@tollroad.com</p>
        </div>

      </div>

      {/* FORM */}
      <div className="contact-form">
        <h2>📧 Send Us a Message</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone (optional)"
            value={form.phone}
            onChange={handleChange}
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* MAP */}
      <div className="map">
        <h2>📍 Find Us Here</h2>

        <iframe
          title="map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.625!2d78.4746!3d17.3850!2m3!1f0!2f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99f9e36!2sHyderabad!5e0!3m2!1sen!2sin!4v1694412345678"
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
        />
      </div>

    </div>
  );
}

export default ContactUs;
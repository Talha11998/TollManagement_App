import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./StaffLogin.css";

function StaffLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/stafflogin",
        {
          username: form.username,
          password: form.password,
        }
      );

      alert(response.data.message);

      localStorage.setItem("token1", response.data.token1);

      navigate("/staffhomepage");
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="staff-login-page">
      <div className="login-container">
        <h2>Toll Staff Login</h2>

        <form onSubmit={login}>
          <div className="form-group">
            <label>Staff Name</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your staff name"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          {error && <p className="error">{error}</p>}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <div className="extra-links">
          <a href="#">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
}

export default StaffLogin;
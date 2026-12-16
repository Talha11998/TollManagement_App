import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./UserLogin.css";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "user",
  });

  // LOGIN
  const login = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "https://tollmanagementsystem.vercel.app/loggingin",
        loginData
      );

      localStorage.setItem("token", res.data.token);

      // Use the role returned by your backend, if available.
      const role = res.data.role;

      if (role === "user") {
        navigate("/dashboard");
      } else if (role === "staff") {
        navigate("/staffhomepage");
      } else if (role === "admin") {
        navigate("/adminhomepage");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Login failed. Please check your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  // SIGNUP
  const signup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "https://tollmanagementsystem.vercel.app/signingup",
        signupData
      );

      // Store token only if signup API returns one.
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      const role = res.data.role || signupData.role;

      if (role === "user") {
        navigate("/dashboard");
      } else if (role === "staff") {
        navigate("/staffhomepage");
      } else {
        navigate("/adminhomepage");
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    setError("");
  };

  return (
    <div className="auth-page">

      {/* NAVBAR */}
      <header className="auth-navbar">
        <div className="auth-brand">
          <div className="auth-brand-logo">TG</div>

          <div>
            <h2>TOLL<span>FLOW</span></h2>
            <p>MANAGEMENT SYSTEM</p>
          </div>
        </div>

        <nav className="auth-nav-links">
          <button onClick={() => navigate("/")}>HOME</button>
          <button onClick={() => navigate("/user")}>USER</button>
          <button onClick={() => navigate("/staff")}>STAFF</button>
          <button onClick={() => navigate("/admin")}>ADMIN</button>
          <button onClick={() => navigate("/contactus")}>
            CONTACT US
          </button>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="auth-main">

        {/* LEFT PANEL */}
        <section className="auth-intro">
          <div className="intro-content">

            <span className="intro-label">
              SMART TOLL MANAGEMENT
            </span>

            <h1>
              Smarter Roads.
              <br />
              <span>Smoother Journeys.</span>
            </h1>

            <p>
              A centralized platform designed to simplify toll operations,
              monitor vehicles and manage intelligent toll infrastructure.
            </p>

            <div className="intro-features">
              <div className="intro-feature">
                <span>✓</span>
                Real-time vehicle monitoring
              </div>

              <div className="intro-feature">
                <span>✓</span>
                Intelligent tariff management
              </div>

              <div className="intro-feature">
                <span>✓</span>
                Centralized toll operations
              </div>
            </div>

            <div className="intro-bottom">
              <div className="intro-line"></div>
              <span>CONNECTING ROADS, SIMPLIFYING TRAVEL</span>
            </div>

          </div>

          <div className="intro-decoration">
            <div className="intro-orbit orbit-one"></div>
            <div className="intro-orbit orbit-two"></div>
            <div className="intro-road-icon">🛣️</div>
          </div>
        </section>

        {/* RIGHT AUTH PANEL */}
        <section className="auth-form-section">

          <div className="auth-card">

            <div className="auth-card-heading">
              <span className="auth-welcome">WELCOME TO TOLLFLOW</span>

              <h2>
                {activeTab === "login"
                  ? "Sign in to your account"
                  : "Create your account"}
              </h2>

              <p>
                {activeTab === "login"
                  ? "Enter your credentials to continue."
                  : "Register to access the toll management platform."}
              </p>
            </div>

            {/* TABS */}
            <div className="auth-tabs">
              <button
                type="button"
                className={activeTab === "login" ? "active" : ""}
                onClick={() => switchTab("login")}
              >
                Sign In
              </button>

              <button
                type="button"
                className={activeTab === "signup" ? "active" : ""}
                onClick={() => switchTab("signup")}
              >
                Sign Up
              </button>
            </div>

            {error && (
              <div className="auth-error">
                {error}
              </div>
            )}

            {/* LOGIN FORM */}
            {activeTab === "login" && (
              <form className="auth-form" onSubmit={login}>

                <div className="auth-field">
                  <label>Email Address</label>
                  <div className="auth-input-wrap">
                    <span>✉</span>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={loginData.email}
                      onChange={(e) =>
                        setLoginData({
                          ...loginData,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>Password</label>
                  <div className="auth-input-wrap">
                    <span>🔒</span>
                    <input
                      type="password"
                      placeholder="Enter your password"
                      value={loginData.password}
                      onChange={(e) =>
                        setLoginData({
                          ...loginData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Sign In"}
                  <span>→</span>
                </button>

                <p className="auth-switch-text">
                  Don't have an account?
                  <button
                    type="button"
                    onClick={() => switchTab("signup")}
                  >
                    Create Account
                  </button>
                </p>
              </form>
            )}

            {/* SIGNUP FORM */}
            {activeTab === "signup" && (
              <form className="auth-form" onSubmit={signup}>

                <div className="auth-field">
                  <label>Full Name</label>
                  <div className="auth-input-wrap">
                    <span>♙</span>
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={signupData.fullname}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          fullname: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>Email Address</label>
                  <div className="auth-input-wrap">
                    <span>✉</span>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          email: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>Password</label>
                  <div className="auth-input-wrap">
                    <span>🔒</span>
                    <input
                      type="password"
                      placeholder="Create a password"
                      value={signupData.password}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          password: e.target.value,
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="auth-field">
                  <label>Account Type</label>
                  <div className="auth-input-wrap">
                    <span>♙</span>
                    <select
                      value={signupData.role}
                      onChange={(e) =>
                        setSignupData({
                          ...signupData,
                          role: e.target.value,
                        })
                      }
                    >
                      <option value="user">User</option>
                      <option value="staff">Staff</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="auth-submit"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Create Account"}
                  <span>→</span>
                </button>

                <p className="auth-switch-text">
                  Already have an account?
                  <button
                    type="button"
                    onClick={() => switchTab("login")}
                  >
                    Sign In
                  </button>
                </p>
              </form>
            )}

            <div className="auth-security">
              <span>🔐</span>
              Secure access to your toll management portal
            </div>

          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="auth-footer">
        <span>© 2026 TOLLFLOW MANAGEMENT SYSTEM</span>
        <span>SMART INFRASTRUCTURE • SMARTER MOBILITY</span>
      </footer>

    </div>
  );
}

export default AuthPage;

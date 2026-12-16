// import { useState } from "react";
// import axios from "axios";
// import {useNavigate} from "react-router-dom";

// function AuthPage() {
//   const [activeTab, setActiveTab] = useState("login");
//   const navigate=useNavigate();
//   // login state
//   const [loginData, setLoginData] = useState({
//     email: "",
//     password: "",
//   });

//   // signup state
//   const [signupData, setSignupData] = useState({
//     fullname: "",
//     email: "",
//     password: "",
//     role: "user",
//   });

//   // LOGIN
//   const login = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await axios.post("http://localhost:3000/loggingin", loginData);

//       alert(res.data.message);
//       localStorage.setItem("token", res.data.token);

//       window.location.href = "/dashboard";
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // SIGNUP
//   const signup = async (e) => {
//     e.preventDefault();
//     console.log(signupData);
//     try {
//       const res = await axios.post("http://localhost:3000/signingup", signupData);
//       alert(res.data.message);
//       const role=res.data.role;
//       if(role=="user"){
//         navigate("/dashboard");
//       }
//       else if(role=="staff"){
//         navigate("/staffhomepage");
//       }
//       else{
//         navigate('/adminhomepage');
//       }
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//     <div style={styles.page}>
      
//       {/* NAVBAR */}
//       <div style={styles.navbar}>
//         <h3 style={{ color: "white" }}>TOLLGATE MANAGEMENT SYSTEM</h3>

//         <div style={styles.navButtons}>
//           <button>HOME</button>
//           <button>USER</button>
//           <button onClick={() => (window.location.href = "/staff")}>
//             STAFF
//           </button>
//           <button onClick={() => (window.location.href = "/admin")}>
//             ADMIN
//           </button>
//           <button onClick={() => (window.location.href = "/contactus")}>CONTACT US</button>
//         </div>
//       </div>

//       {/* AUTH BOX */}
//       <div style={styles.container}>
        
//         {/* TABS */}
//         <div style={styles.tabs}>
//           <div
//             onClick={() => setActiveTab("login")}
//             style={activeTab === "login" ? styles.activeTab : styles.tab}
//           >
//             Login
//           </div>

//           <div
//             onClick={() => setActiveTab("signup")}
//             style={activeTab === "signup" ? styles.activeTab : styles.tab}
//           >
//             Signup
//           </div>
//         </div>

//         {/* LOGIN FORM */}
//         {activeTab === "login" && (
//           <form onSubmit={login} style={styles.form}>
//             <input
//               type="email"
//               placeholder="Email"
//               onChange={(e) =>
//                 setLoginData({ ...loginData, email: e.target.value })
//               }
//             />

//             <input
//               type="password"
//               placeholder="Password"
//               onChange={(e) =>
//                 setLoginData({ ...loginData, password: e.target.value })
//               }
//             />

//             <button>Login</button>

//             <p onClick={() => setActiveTab("signup")} style={styles.link}>
//               Don't have account? Signup
//             </p>
//           </form>
//         )}

//         {/* SIGNUP FORM */}
//         {activeTab === "signup" && (
//           <form onSubmit={signup} style={styles.form}>
//             <input
//               type="text"
//               placeholder="Full Name"
//               onChange={(e) =>
//                 setSignupData({ ...signupData, fullname: e.target.value })
//               }
//             />

//             <select
//               onChange={(e) =>
//                 setSignupData({ ...signupData, role: e.target.value })
//               }
//             >
//               <option value="user">USER</option>
//               <option value="staff">STAFF</option>
//               <option value="admin">ADMIN</option>
//             </select>

//             <input
//               type="email"
//               placeholder="Email"
//               onChange={(e) =>
//                 setSignupData({ ...signupData, email: e.target.value })
//               }
//             />

//             <input
//               type="password"
//               placeholder="Password"
//               onChange={(e) =>
//                 setSignupData({ ...signupData, password: e.target.value })
//               }
//             />

//             <button>Signup</button>

//             <p onClick={() => setActiveTab("login")} style={styles.link}>
//               Already have account? Login
//             </p>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

// export default AuthPage;
// const styles = {
//   page: {
//     height: "100vh",
//     backgroundImage: "url('/tollimg2.jpg')",
//     backgroundSize: "cover",
//   },

//   navbar: {
//     display: "flex",
//     justifyContent: "space-between",
//     backgroundColor: "rgb(22,22,139)",
//     padding: "10px",
//   },

//   navButtons: {
//     display: "flex",
//     gap: "10px",
//   },

//   container: {
//     position: "absolute",
//     top: "200px",
//     left: "480px",
//     background: "red",
//     padding: "16px",
//     width: "250px",
//     borderRadius: "8px",
//   },

//   tabs: {
//     display: "flex",
//     justifyContent: "space-between",
//     cursor: "pointer",
//     marginBottom: "10px",
//   },

//   tab: {
//     padding: "8px",
//     color: "white",
//   },

//   activeTab: {
//     padding: "8px",
//     color: "#ffeb3b",
//     borderBottom: "2px solid #ffeb3b",
//   },

//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px",
//   },

//   link: {
//     color: "#ffeb3b",
//     cursor: "pointer",
//     textAlign: "center",
//   },
// };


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

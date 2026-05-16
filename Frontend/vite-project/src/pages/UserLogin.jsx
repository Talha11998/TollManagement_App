import { useState } from "react";
import axios from "axios";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");

  // login state
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // signup state
  const [signupData, setSignupData] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "user",
  });

  // LOGIN
  const login = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/loggingin", loginData);

      alert(res.data.message);
      localStorage.setItem("token", res.data.token);

      window.location.href = "/dashboard";
    } catch (err) {
      console.log(err);
    }
  };

  // SIGNUP
  const signup = async (e) => {
    e.preventDefault();
    console.log(signupData);
    try {
      const res = await axios.post("http://localhost:3000/signingup", signupData);
      alert(res.data.message);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.page}>
      
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h3 style={{ color: "white" }}>TOLLGATE MANAGEMENT SYSTEM</h3>

        <div style={styles.navButtons}>
          <button>HOME</button>
          <button>USER</button>
          <button onClick={() => (window.location.href = "/staff")}>
            STAFF
          </button>
          <button onClick={() => (window.location.href = "/admin")}>
            ADMIN
          </button>
          <button onClick={() => (window.location.href = "/contactus")}>CONTACT US</button>
        </div>
      </div>

      {/* AUTH BOX */}
      <div style={styles.container}>
        
        {/* TABS */}
        <div style={styles.tabs}>
          <div
            onClick={() => setActiveTab("login")}
            style={activeTab === "login" ? styles.activeTab : styles.tab}
          >
            Login
          </div>

          <div
            onClick={() => setActiveTab("signup")}
            style={activeTab === "signup" ? styles.activeTab : styles.tab}
          >
            Signup
          </div>
        </div>

        {/* LOGIN FORM */}
        {activeTab === "login" && (
          <form onSubmit={login} style={styles.form}>
            <input
              type="email"
              placeholder="Email"
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
            />

            <button>Login</button>

            <p onClick={() => setActiveTab("signup")} style={styles.link}>
              Don't have account? Signup
            </p>
          </form>
        )}

        {/* SIGNUP FORM */}
        {activeTab === "signup" && (
          <form onSubmit={signup} style={styles.form}>
            <input
              type="text"
              placeholder="Full Name"
              onChange={(e) =>
                setSignupData({ ...signupData, fullname: e.target.value })
              }
            />

            <select
              onChange={(e) =>
                setSignupData({ ...signupData, role: e.target.value })
              }
            >
              <option value="user">USER</option>
              <option value="staff">STAFF</option>
              <option value="admin">ADMIN</option>
            </select>

            <input
              type="email"
              placeholder="Email"
              onChange={(e) =>
                setSignupData({ ...signupData, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setSignupData({ ...signupData, password: e.target.value })
              }
            />

            <button>Signup</button>

            <p onClick={() => setActiveTab("login")} style={styles.link}>
              Already have account? Login
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export default AuthPage;
const styles = {
  page: {
    height: "100vh",
    backgroundImage: "url('/tollimg2.jpg')",
    backgroundSize: "cover",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "rgb(22,22,139)",
    padding: "10px",
  },

  navButtons: {
    display: "flex",
    gap: "10px",
  },

  container: {
    position: "absolute",
    top: "200px",
    left: "480px",
    background: "red",
    padding: "16px",
    width: "250px",
    borderRadius: "8px",
  },

  tabs: {
    display: "flex",
    justifyContent: "space-between",
    cursor: "pointer",
    marginBottom: "10px",
  },

  tab: {
    padding: "8px",
    color: "white",
  },

  activeTab: {
    padding: "8px",
    color: "#ffeb3b",
    borderBottom: "2px solid #ffeb3b",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  link: {
    color: "#ffeb3b",
    cursor: "pointer",
    textAlign: "center",
  },
};
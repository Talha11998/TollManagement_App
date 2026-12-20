require("dotenv").config();
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const sequelize = require("./util/database");

const authRoutes = require("./routes/authRoutes");
const renewalRoute = require("./routes/userRoutes");
const transactionRoute = require("./routes/transactionRoute");
const stafflgnRoute = require("./routes/staffRoutes");
const adminRoutes = require("./routes/adminRoutes");

// CORS - must be first
const corsOptions = {
  origin: [
    "https://toll-management-app-lake.vercel.app",
    "http://localhost:5173"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
};

app.use(cors(corsOptions));

// Body parsers
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

// Database readiness
const dbReady = sequelize.authenticate()
  .then(() => sequelize.sync({ force: false }));

app.use(async (req, res, next) => {
  try {
    await dbReady;
    next();
  } catch (error) {
    console.error("Database initialization failed:", error);
    res.status(500).json({
      message: "Database connection failed"
    });
  }
});

// Routes
app.use(renewalRoute);
app.use(authRoutes);
app.use(transactionRoute);
app.use(stafflgnRoute);
app.use(adminRoutes);

module.exports = app;

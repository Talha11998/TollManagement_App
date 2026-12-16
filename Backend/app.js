
require("dotenv").config();

const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const sequelize = require("./util/database");

const lsRoutes = require("./routes/lsRoutes");
const renewalRoute = require("./routes/renewalRoute");
const transactionRoute = require("./routes/transactionRoute");
const stafflgnRoute = require("./routes/stafflgnRoute");
const adminRoutes = require("./routes/admin");

// Models
const Pass = require("./models/pass");
const Payment = require("./models/Payment");
const VehicleClass = require("./models/vehicleclass");
const Vehicle = require("./models/vehicle");
const { TollPlaza, Lane, VehicleJourney } = require("./models/tollplaza_lane");
const TariffRule = require("./models/tariffrule");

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

app.use(express.json());

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.static(path.join(__dirname, "public")));

// Database initialization
const dbReady = sequelize.sync({ force: false });

// Wait for database before processing requests
app.use(async (req, res, next) => {
  try {
    await dbReady;
    next();
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({
      message: "Database connection failed"
    });
  }
});

// Routes
app.use(renewalRoute);
app.use(lsRoutes);
app.use(transactionRoute);
app.use(stafflgnRoute);
app.use(adminRoutes);

// Export Express application for Vercel
module.exports = app;

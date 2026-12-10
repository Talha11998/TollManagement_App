require("dotenv").config();
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const cors = require("cors");
const sequelize = require("./util/database");

const path = require("path");
const lsRoutes = require("./routes/lsRoutes");
const renewalRoute = require("./routes/renewalRoute");
const transactionRoute = require("./routes/transactionRoute");
const Pass = require("./models/pass");
const Payment = require("./models/Payment");
const VehicleClass = require("./models/vehicleclass");
const Vehicle = require("./models/vehicle");
const stafflgnRoute = require("./routes/stafflgnRoute");
const { TollPlaza, Lane, VehicleJourney } = require("./models/tollplaza_lane");
const adminRoutes = require("./routes/admin");
const TariffRule = require("./models/tariffrule");

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());

app.use(express.static("public"));

app.use(renewalRoute);
app.use(lsRoutes);
app.use(transactionRoute);
app.use(stafflgnRoute);
app.use(adminRoutes);

sequelize
  .sync({ force: false })
  .then((result) => {
    app.listen(3000, () => {
      console.log("Server is running successfully on port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });

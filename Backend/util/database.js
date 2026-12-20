const Sequelize = require("sequelize");
const fs = require("fs");
const path = require("path");
const mysql = require('mysql2');

require("dotenv").config({
    path: path.resolve(__dirname, "../.env")
});

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 4000),
    dialect: "mysql",
    dialectOptions: {
      ssl: {
        ca: fs.readFileSync(
          path.join(__dirname, "../isrgrootx1.pem")
        )
      }
    },
    logging: false
  }
);

module.exports = sequelize;
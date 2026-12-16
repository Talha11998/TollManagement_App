
// const Sequelize = require('sequelize');
// console.log(process.env.DB_USER);
// console.log(process.env.DB_PASSWORD);
// const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASSWORD, {
//   host: "localhost",
//   dialect:"mysql"
// });

// module.exports=sequelize;


const Sequelize = require("sequelize");
const fs = require("fs");
const path = require("path");
const mysql = require('mysql2');
console.log("DB CONFIG CHECK:", {
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  port: process.env.DB_PORT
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

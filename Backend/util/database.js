// const mysql = require('mysql2');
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

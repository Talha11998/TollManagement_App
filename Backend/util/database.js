const mysql = require('mysql2');
const Sequelize = require('sequelize');
console.log(process.env.DB_USER);
console.log(process.env.DB_PASSWORD);
const sequelize = new Sequelize(process.env.DB_NAME,process.env.DB_USER,process.env.DB_PASSWORD, {
  host: "localhost",
  dialect:"mysql"
});

module.exports=sequelize;
const { DataTypes } = require("sequelize");
const sequelize = require("../util/database");

const Tollfeepayment = sequelize.define(
  "tollfeepayment",
  {
    plaza: {
      type: DataTypes.STRING,
      allownull: false,
    },
    vehicleClass: {
      type: DataTypes.STRING,
    },
    plate: {
      type: DataTypes.STRING,
    },
    driverName: {
      type: DataTypes.STRING,
    },
    paymentMethod: {
      type: DataTypes.STRING,
    },
    amount: {
      type: DataTypes.INTEGER,
    },
    notes: {
      type: DataTypes.STRING,
    },
    paymentStatus: {
      type: DataTypes.STRING,
    },
    orderId: {
      type: DataTypes.STRING,
    },
  },
  {
    tableName: "tollfeepayments",
    timestamps: true, // ✅ enables createdAt & updatedAt
    createdAt: "createdAt", // optional: rename column
    updatedAt: "updatedAt", // because you already have created_at
  },
);

module.exports = Tollfeepayment;

const { DataTypes } = require("sequelize");
const sequelize = require("../util/database"); // your Sequelize instance

const VehicleClass = sequelize.define(
  "VehicleClass",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
    },
    axle_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "vehicle_classes",
    timestamps: false, // no createdAt/updatedAt in your table
  },
);

module.exports = VehicleClass;

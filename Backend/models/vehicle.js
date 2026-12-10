const { DataTypes } = require("sequelize");
const sequelize = require("../util/database"); // your Sequelize instance

const Vehicle = sequelize.define(
  "Vehicle",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    owner_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
    plate: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    class_id: {
      type: DataTypes.INTEGER,
      references: { model: "vehicle_classes", key: "id" },
    },
  },
  {
    tableName: "vehicles",
    timestamps: true, // ✅ enables createdAt & updatedAt
    createdAt: "createdAt", // optional: rename column
    updatedAt: "updatedAt", // because you already have created_at
  },
);

module.exports = Vehicle;

const { DataTypes } = require("sequelize");
const sequelize = require("../util/database");

const TariffRule = sequelize.define(
  "TariffRule",
  {
    vehicle_class: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    plaza_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    start_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    end_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },
    day_type: {
      type: DataTypes.ENUM("Weekday", "Weekend", "Any"),
      allowNull: false,
      defaultValue: "Any",
    },
    base_rate: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
  },
  {
    tableName: "tariff_rules",
    timestamps: true, // createdAt / updatedAt
  },
);

module.exports = TariffRule;

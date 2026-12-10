const { DataTypes } = require('sequelize');
const sequelize = require('../util/database');
const Vehicle=require('./vehicle');

// TollPlaza model
const TollPlaza = sequelize.define('TollPlaza', {
  name: { type: DataTypes.STRING, allowNull: false },
  location: { type: DataTypes.STRING, allowNull: false },
  total_lanes: { type: DataTypes.INTEGER, allowNull: false }
});

// Lanes model
const Lane = sequelize.define('Lane', {
  lane_number: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.ENUM('FASTAG','Cash','Hybrid'), allowNull: false },
  status: { type: DataTypes.ENUM('OPEN','CLOSED','MAINTENANCE'), defaultValue: 'OPEN' }
});

// Associations
TollPlaza.hasMany(Lane, { foreignKey: 'plaza_id' });
Lane.belongsTo(TollPlaza, { foreignKey: 'plaza_id' });

const VehicleJourney = sequelize.define('VehicleJourney', {
  entry_time: { type: DataTypes.DATE, allowNull: false },
  exit_time: { type: DataTypes.DATE },
  toll_fee: { type: DataTypes.DECIMAL(10,2) },
  status: { type: DataTypes.ENUM('ONGOING','COMPLETED','BYPASSED'), defaultValue: 'ONGOING' }
});

// Associations
Vehicle.hasMany(VehicleJourney, { foreignKey: 'vehicle_id' });
VehicleJourney.belongsTo(Vehicle, { foreignKey: 'vehicle_id' });

TollPlaza.hasMany(VehicleJourney, { foreignKey: 'entry_plaza_id' });
TollPlaza.hasMany(VehicleJourney, { foreignKey: 'exit_plaza_id' });
VehicleJourney.belongsTo(TollPlaza, { as: 'EntryPlaza', foreignKey: 'entry_plaza_id' });
VehicleJourney.belongsTo(TollPlaza, { as: 'ExitPlaza', foreignKey: 'exit_plaza_id' });

Lane.hasMany(VehicleJourney, { foreignKey: 'entry_lane_id' });
Lane.hasMany(VehicleJourney, { foreignKey: 'exit_lane_id' });
VehicleJourney.belongsTo(Lane, { as: 'EntryLane', foreignKey: 'entry_lane_id' });
VehicleJourney.belongsTo(Lane, { as: 'ExitLane', foreignKey: 'exit_lane_id' });



module.exports={TollPlaza,Lane,VehicleJourney};
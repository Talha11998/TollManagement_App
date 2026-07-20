const{DataTypes}=require('sequelize');
const sequelize = require('../util/database');

const Pass=sequelize.define('pass',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    passId:{
        type:DataTypes.STRING(255),
    },
    fullname:{
        type:DataTypes.STRING(255),
    },
    duration:{
        type:DataTypes.INTEGER,

    },
    amount:{
        type:DataTypes.INTEGER,
    
    },
    user_id:{
        type:DataTypes.INTEGER,
    }
})

module.exports = Pass;

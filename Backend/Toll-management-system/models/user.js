const {DataTypes}= require('sequelize');

const sequelize = require('../util/database');

const User = sequelize.define('user',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    fullname: DataTypes.STRING(255),
    role:{
    type: DataTypes.ENUM("user", "staff", "admin"),
    allowNull: false
    },
    email: {
    type:DataTypes.STRING(255),
    allowNull: false,
    unique: true
    },
    hash: {
        type:DataTypes.STRING(255),
        allowNull:false
    }
})

module.exports = User;
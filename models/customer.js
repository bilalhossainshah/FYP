const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const Customer = sequelize.define('customer', {
    
    phoneNo: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false, 
    },
    address: {
        type: DataTypes.STRING,
        allowNull: true, 
    },
});

module.exports = Customer;

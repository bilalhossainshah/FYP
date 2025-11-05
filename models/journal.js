const sequelize = require('../config/db');
const { DataTypes } = require('sequelize');

const Journal = sequelize.define('journal', {
  journal_name: {
    type: DataTypes.STRING,
    allowNull: false, // "title" field is required
  },
  Scope: {
    type: DataTypes.STRING,
    allowNull: false, // "publisher" field is required
  },
  SJR: {
    type: DataTypes.STRING,
    allowNull: true, // "keywords" field is optional
  },
  Relevance: {
    type: DataTypes.STRING,
    allowNull: false, // "issn" field is required
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false, // Foreign key to User
    references: {
      model: 'users', // Name of the related table
      key: 'id', // Key in the related table
    },
  },
});

module.exports = Journal;

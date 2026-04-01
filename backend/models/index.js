const sequelize = require('../config/db');
const User = require('./userModel');
const Property = require('./propertyModel');

// Relationship
User.hasMany(Property, { foreignKey: 'createdBy' });
Property.belongsTo(User, { foreignKey: 'createdBy' });

module.exports = {
  sequelize,
  User,
  Property
};
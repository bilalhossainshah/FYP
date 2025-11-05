const user =require('./user');
const customer = require('./customer');
const journal = require('./journal');
const models = {
    user,
    customer,
    journal,
}

user.hasOne(customer);
customer.belongsTo(user);

user.hasMany(journal);
journal.belongsTo(user);

module.exports = models;
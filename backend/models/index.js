const sequelize = require('../config/database');
const User = require('./User');
const Penduduk = require('./Penduduk');

// Define associations here if any

const db = {};
db.sequelize = sequelize;
db.User = User;
db.Penduduk = Penduduk;

// Sync all models with the database
// Use { force: true } only in development to drop and re-create tables
// db.sequelize.sync({ force: false })
//   .then(() => {
//     console.log('Database & tables created!');
//   })
//   .catch(err => console.log('Error syncing database: ', err));

module.exports = db;

const express = require('express');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const db = require('./models'); // Import models to sync

dotenv.config();

const app = express();
app.use(express.json());

// Test DB connection and sync models
sequelize.authenticate()
  .then(() => {
    console.log('Database connected...');
    return db.sequelize.sync({ force: false }); // Use { force: true } only in development to drop and re-create tables
  })
  .then(() => console.log('Database synchronized!'))
  .catch(err => console.log('Error: ' + err));

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/penduduk', require('./routes/penduduk'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Penduduk = sequelize.define('Penduduk', {
  nik: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    primaryKey: true,
  },
  nama: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  tempat_lahir: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  tanggal_lahir: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
  jenis_kelamin: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  alamat: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  agama: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status_perkawinan: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  pekerjaan: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  kewarganegaraan: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

module.exports = Penduduk;

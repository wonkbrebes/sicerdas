const { Penduduk } = require('../models');

exports.getAllPenduduk = async (req, res) => {
  try {
    const penduduk = await Penduduk.findAll();
    res.json(penduduk);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getPendudukByNik = async (req, res) => {
  try {
    const penduduk = await Penduduk.findOne({ where: { nik: req.params.nik } });
    if (!penduduk) {
      return res.status(404).json({ msg: 'Penduduk not found' });
    }
    res.json(penduduk);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.createPenduduk = async (req, res) => {
  const { nik, nama, tempat_lahir, tanggal_lahir, jenis_kelamin, alamat, agama, status_perkawinan, pekerjaan, kewarganegaraan } = req.body;
  try {
    const newPenduduk = await Penduduk.create({
      nik,
      nama,
      tempat_lahir,
      tanggal_lahir,
      jenis_kelamin,
      alamat,
      agama,
      status_perkawinan,
      pekerjaan,
      kewarganegaraan,
    });
    res.json(newPenduduk);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updatePenduduk = async (req, res) => {
  const { nama, tempat_lahir, tanggal_lahir, jenis_kelamin, alamat, agama, status_perkawinan, pekerjaan, kewarganegaraan } = req.body;
  try {
    let penduduk = await Penduduk.findOne({ where: { nik: req.params.nik } });
    if (!penduduk) {
      return res.status(404).json({ msg: 'Penduduk not found' });
    }

    penduduk.nama = nama || penduduk.nama;
    penduduk.tempat_lahir = tempat_lahir || penduduk.tempat_lahir;
    penduduk.tanggal_lahir = tanggal_lahir || penduduk.tanggal_lahir;
    penduduk.jenis_kelamin = jenis_kelamin || penduduk.jenis_kelamin;
    penduduk.alamat = alamat || penduduk.alamat;
    penduduk.agama = agama || penduduk.agama;
    penduduk.status_perkawinan = status_perkawinan || penduduk.status_perkawinan;
    penduduk.pekerjaan = pekerjaan || penduduk.pekerjaan;
    penduduk.kewarganegaraan = kewarganegaraan || penduduk.kewarganegaraan;

    await penduduk.save();
    res.json(penduduk);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.deletePenduduk = async (req, res) => {
  try {
    const result = await Penduduk.destroy({ where: { nik: req.params.nik } });
    if (result === 0) {
      return res.status(404).json({ msg: 'Penduduk not found' });
    }
    res.json({ msg: 'Penduduk removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

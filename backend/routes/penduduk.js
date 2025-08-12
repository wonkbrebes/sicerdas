const express = require('express');
const router = express.Router();
const pendudukController = require('../controllers/pendudukController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, pendudukController.getAllPenduduk);
router.get('/:nik', authMiddleware, pendudukController.getPendudukByNik);
router.post('/', authMiddleware, pendudukController.createPenduduk);
router.put('/:nik', authMiddleware, pendudukController.updatePenduduk);
router.delete('/:nik', authMiddleware, pendudukController.deletePenduduk);

module.exports = router;

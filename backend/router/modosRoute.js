const modoController = require('../controllers/modoController');
const express = require('express');
const router = express.Router();

router.get('/modos', modoController.getModos);
router.post('/modos', modoController.createModo);
router.delete('/modos/:num_pago', modoController.deleteModo);

module.exports = router;
const express = require('express');
const router = express.Router();

const salaController = require('../controllers/salaController');

router.get('/', salaController.list);
router.post('/', salaController.save);
router.delete('/:sala_cod', salaController.delete);
router.get('/:sala_cod', salaController.edit);
router.post('/:sala_cod', salaController.update);

module.exports = router;

const express = require('express');
const router = express.Router();

const doctorController = require('../controllers/doctorController');

router.get('/', doctorController.list);
router.post('/', doctorController.save);
router.delete('/:doctor_no', doctorController.delete);
router.get('/:doctor_no', doctorController.edit);
router.post('/:doctor_no', doctorController.update);

module.exports = router;

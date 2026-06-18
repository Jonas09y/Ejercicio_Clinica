const express = require('express');
const router = express.Router();

const hospitalController = require('../controllers/hospitalController');

router.get('/', hospitalController.list);
router.post('/', hospitalController.save);
router.delete('/:hospital_cod', hospitalController.delete);
router.get('/:hospital_cod', hospitalController.edit);
router.post('/:hospital_cod', hospitalController.update);

module.exports = router;

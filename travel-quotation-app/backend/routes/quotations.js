const express = require('express');
const controller = require('../controllers/quotationsController');

const router = express.Router();

router.get('/', controller.list);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);
router.get('/:id/pdf', controller.generatePdf);

module.exports = router;

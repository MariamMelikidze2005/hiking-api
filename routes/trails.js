const express = require('express');
const trailController = require('../controllers/trailController');

const router = express.Router();

router.get('/', trailController.list);
router.get('/:id', trailController.getOne);
router.post('/', trailController.create);
router.patch('/:id', trailController.update);
router.delete('/:id', trailController.remove);

module.exports = router;
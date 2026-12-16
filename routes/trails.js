const express = require('express');
const trailController = require('../controllers/trailController');
const reviewController = require('../controllers/reviewController');
const requireAuth = require('../middlewares/requireAuth');

const router = express.Router();

router.get('/', trailController.list);
router.get('/:id', trailController.getOne);
router.post('/', requireAuth, trailController.create);
router.patch('/:id', requireAuth, trailController.update);
router.patch('/:id/approve', requireAuth, trailController.approve);
router.delete('/:id', requireAuth, trailController.remove);

router.get('/:id/reviews', reviewController.list);
router.post('/:id/reviews', requireAuth, reviewController.create);

module.exports = router;
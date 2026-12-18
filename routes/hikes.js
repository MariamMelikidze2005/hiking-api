const express = require('express');
const hikeController = require('../controllers/hikeController');
const requireAuth = require('../middlewares/requireAuth');

const router = express.Router();

router.get('/', hikeController.list);
router.get('/:id', hikeController.getOne);

router.post('/', requireAuth, hikeController.create);
router.post('/:id/join', requireAuth, hikeController.join);
router.post('/:id/leave', requireAuth, hikeController.leave);
router.delete('/:id', requireAuth, hikeController.remove);

module.exports = router;
const express = require('express');
const {
  getSwimmers,
  getSwimmer,
  createSwimmer,
  updateSwimmer,
  deleteSwimmer,
  getSwimmerStats
} = require('../controllers/swimmerController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getSwimmers);
router.get('/:id', getSwimmer);
router.get('/:id/stats', getSwimmerStats);
router.post('/', protect, authorize('admin', 'coach'), createSwimmer);
router.put('/:id', protect, authorize('admin', 'coach'), updateSwimmer);
router.delete('/:id', protect, authorize('admin'), deleteSwimmer);

module.exports = router;

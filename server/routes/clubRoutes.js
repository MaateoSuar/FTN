const express = require('express');
const {
  getClubs,
  getClub,
  createClub,
  updateClub,
  deleteClub,
  getClubStats
} = require('../controllers/clubController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getClubs);
router.get('/:id', getClub);
router.get('/:id/stats', getClubStats);
router.post('/', protect, authorize('admin'), createClub);
router.put('/:id', protect, authorize('admin'), updateClub);
router.delete('/:id', protect, authorize('admin'), deleteClub);

module.exports = router;

const express = require('express');
const {
  getCompetitions,
  getCompetition,
  createCompetition,
  updateCompetition,
  deleteCompetition,
  getCompetitionStats
} = require('../controllers/competitionController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getCompetitions);
router.get('/:id', getCompetition);
router.get('/:id/stats', getCompetitionStats);
router.post('/', protect, authorize('admin'), createCompetition);
router.put('/:id', protect, authorize('admin'), updateCompetition);
router.delete('/:id', protect, authorize('admin'), deleteCompetition);

module.exports = router;

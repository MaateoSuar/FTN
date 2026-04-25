const express = require('express');
const {
  generateRanking,
  getRankings,
  getRanking
} = require('../controllers/rankingController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getRankings);
router.get('/:id', getRanking);
router.post('/generate', protect, authorize('admin'), generateRanking);

module.exports = router;

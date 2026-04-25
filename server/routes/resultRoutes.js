const express = require('express');
const {
  getResults,
  createResult,
  updateResult,
  deleteResult
} = require('../controllers/resultController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getResults);
router.post('/', protect, authorize('admin'), createResult);
router.put('/:id', protect, authorize('admin'), updateResult);
router.delete('/:id', protect, authorize('admin'), deleteResult);

module.exports = router;

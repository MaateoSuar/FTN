const express = require('express');
const {
  getRecords,
  getRecordsByCategory,
  getAllRecordsGrouped
} = require('../controllers/recordController');

const router = express.Router();

router.get('/', getRecords);
router.get('/grouped', getAllRecordsGrouped);
router.get('/category/:category', getRecordsByCategory);

module.exports = router;

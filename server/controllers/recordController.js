const { Record, Event } = require('../models');

const getRecords = async (req, res) => {
  try {
    const { category, gender, eventId, recordType } = req.query;
    
    let query = {};
    
    if (category) query.category = category;
    if (gender) query.gender = gender;
    if (eventId) query.eventId = eventId;
    if (recordType) query.recordType = recordType;
    
    const records = await Record.find(query)
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .populate('competitionId')
      .sort({ eventId: 1, category: 1 });
    
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRecordsByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    
    const records = await Record.find({ category })
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .sort({ eventId: 1 });
    
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllRecordsGrouped = async (req, res) => {
  try {
    const records = await Record.find({ recordType: 'provincial' })
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .sort({ category: 1, eventId: 1 });
    
    const grouped = records.reduce((acc, record) => {
      const key = `${record.category}-${record.gender}`;
      if (!acc[key]) {
        acc[key] = {
          category: record.category,
          gender: record.gender,
          records: []
        };
      }
      acc[key].records.push(record);
      return acc;
    }, {});
    
    res.json(Object.values(grouped));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getRecords,
  getRecordsByCategory,
  getAllRecordsGrouped
};

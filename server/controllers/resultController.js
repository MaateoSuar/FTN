const { Result, Swimmer, Record, Event, Competition, Club } = require('../models');
const { formatTime } = require('../utils/timeFormatter');

const getResults = async (req, res) => {
  try {
    const { competitionId, swimmerId, eventId, category } = req.query;
    
    let query = {};
    
    if (competitionId) query.competitionId = competitionId;
    if (swimmerId) query.swimmerId = swimmerId;
    if (eventId) query.eventId = eventId;
    if (category) query.category = category;
    
    const results = await Result.find(query)
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .populate('competitionId')
      .sort({ date: -1, position: 1 });
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createResult = async (req, res) => {
  try {
    const {
      competitionId,
      eventId,
      swimmerId,
      time,
      heat,
      lane,
      position,
      isDisqualified,
      disqualificationReason
    } = req.body;
    
    const swimmer = await Swimmer.findById(swimmerId);
    const event = await Event.findById(eventId);
    const competition = await Competition.findById(competitionId);
    const club = await Club.findById(swimmer.clubId);
    
    if (!swimmer || !event || !competition) {
      return res.status(404).json({ message: 'Datos no encontrados' });
    }
    
    const timeFormatted = formatTime(time);
    
    const result = await Result.create({
      competitionId,
      competitionName: competition.name,
      eventId,
      eventName: event.name,
      swimmerId,
      swimmerName: swimmer.fullName,
      clubId: swimmer.clubId,
      clubName: club.name,
      category: swimmer.currentCategory,
      gender: swimmer.gender,
      time,
      timeFormatted,
      heat,
      lane,
      position,
      isDisqualified,
      disqualificationReason,
      date: competition.startDate,
      createdBy: req.user._id
    });
    
    if (!isDisqualified) {
      await checkPersonalBest(result);
      await checkRecord(result);
      await updateSwimmerStats(swimmerId);
    }
    
    const populatedResult = await Result.findById(result._id)
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .populate('competitionId');
    
    res.status(201).json(populatedResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const checkPersonalBest = async (result) => {
  const previousBest = await Result.findOne({
    swimmerId: result.swimmerId,
    eventId: result.eventId,
    isDisqualified: false
  }).sort({ time: 1 });
  
  if (!previousBest || result.time < previousBest.time) {
    result.isPersonalBest = true;
    await result.save();
    
    const swimmer = await Swimmer.findById(result.swimmerId);
    const existingPBIndex = swimmer.personalBests.findIndex(
      pb => pb.eventId.toString() === result.eventId.toString()
    );
    
    const pbData = {
      eventId: result.eventId,
      eventName: result.eventName,
      time: result.time,
      competitionId: result.competitionId,
      competitionName: result.competitionName,
      date: result.date,
      category: result.category
    };
    
    if (existingPBIndex >= 0) {
      swimmer.personalBests[existingPBIndex] = pbData;
    } else {
      swimmer.personalBests.push(pbData);
    }
    
    await swimmer.save();
  }
};

const checkRecord = async (result) => {
  const currentRecord = await Record.findOne({
    eventId: result.eventId,
    category: result.category,
    gender: result.gender,
    recordType: 'provincial'
  });
  
  if (!currentRecord || result.time < currentRecord.time) {
    const swimmer = await Swimmer.findById(result.swimmerId);
    const club = await Club.findById(result.clubId);
    
    const recordData = {
      eventId: result.eventId,
      eventName: result.eventName,
      category: result.category,
      gender: result.gender,
      recordType: 'provincial',
      swimmerId: result.swimmerId,
      swimmerName: result.swimmerName,
      clubId: result.clubId,
      clubName: club.name,
      time: result.time,
      timeFormatted: result.timeFormatted,
      competitionId: result.competitionId,
      competitionName: result.competitionName,
      date: result.date,
      venue: result.competitionId ? (await Competition.findById(result.competitionId)).venue : null,
      updatedBy: result.createdBy
    };
    
    if (currentRecord) {
      recordData.previousRecord = {
        swimmerId: currentRecord.swimmerId,
        swimmerName: currentRecord.swimmerName,
        time: currentRecord.time,
        date: currentRecord.date
      };
      
      await Record.findByIdAndUpdate(currentRecord._id, recordData);
    } else {
      await Record.create(recordData);
    }
    
    result.isRecord = true;
    result.recordType = 'provincial';
    await result.save();
  }
};

const updateSwimmerStats = async (swimmerId) => {
  const totalEvents = await Result.countDocuments({ swimmerId });
  const totalCompetitions = await Result.distinct('competitionId', { swimmerId });
  
  await Swimmer.findByIdAndUpdate(swimmerId, {
    totalEvents,
    totalCompetitions: totalCompetitions.length
  });
};

const updateResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    
    if (!result) {
      return res.status(404).json({ message: 'Resultado no encontrado' });
    }
    
    const { time, heat, lane, position, isDisqualified, disqualificationReason } = req.body;
    
    if (time) {
      result.time = time;
      result.timeFormatted = formatTime(time);
    }
    
    result.heat = heat !== undefined ? heat : result.heat;
    result.lane = lane !== undefined ? lane : result.lane;
    result.position = position !== undefined ? position : result.position;
    result.isDisqualified = isDisqualified !== undefined ? isDisqualified : result.isDisqualified;
    result.disqualificationReason = disqualificationReason || result.disqualificationReason;
    
    await result.save();
    
    if (!result.isDisqualified && time) {
      await checkPersonalBest(result);
      await checkRecord(result);
    }
    
    const updatedResult = await Result.findById(result._id)
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .populate('competitionId');
    
    res.json(updatedResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id);
    
    if (!result) {
      return res.status(404).json({ message: 'Resultado no encontrado' });
    }
    
    await Result.findByIdAndDelete(req.params.id);
    await updateSwimmerStats(result.swimmerId);
    
    res.json({ message: 'Resultado eliminado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getResults,
  createResult,
  updateResult,
  deleteResult
};

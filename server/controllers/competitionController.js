const { Competition, Result, Swimmer } = require('../models');

const getCompetitions = async (req, res) => {
  try {
    const { status, year } = req.query;
    
    let query = {};
    
    if (status) query.status = status;
    
    if (year) {
      const startOfYear = new Date(`${year}-01-01`);
      const endOfYear = new Date(`${year}-12-31`);
      query.startDate = { $gte: startOfYear, $lte: endOfYear };
    }
    
    const competitions = await Competition.find(query)
      .populate('organizingClubId')
      .sort({ startDate: -1 });
    
    res.json(competitions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCompetition = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id)
      .populate('organizingClubId')
      .populate('events.eventId');
    
    if (!competition) {
      return res.status(404).json({ message: 'Competencia no encontrada' });
    }
    
    const results = await Result.find({ competitionId: competition._id })
      .populate('swimmerId')
      .populate('clubId')
      .populate('eventId')
      .sort({ eventId: 1, position: 1 });
    
    res.json({ competition, results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCompetition = async (req, res) => {
  try {
    const {
      name,
      description,
      startDate,
      endDate,
      venue,
      city,
      poolLength,
      organizingClubId,
      events
    } = req.body;
    
    const competition = await Competition.create({
      name,
      description,
      startDate,
      endDate,
      venue,
      city,
      poolLength,
      organizingClubId,
      events,
      createdBy: req.user._id
    });
    
    const populatedCompetition = await Competition.findById(competition._id)
      .populate('organizingClubId')
      .populate('events.eventId');
    
    res.status(201).json(populatedCompetition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCompetition = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id);
    
    if (!competition) {
      return res.status(404).json({ message: 'Competencia no encontrada' });
    }
    
    const {
      name,
      description,
      startDate,
      endDate,
      venue,
      city,
      poolLength,
      organizingClubId,
      status,
      events
    } = req.body;
    
    competition.name = name || competition.name;
    competition.description = description || competition.description;
    competition.startDate = startDate || competition.startDate;
    competition.endDate = endDate || competition.endDate;
    competition.venue = venue || competition.venue;
    competition.city = city || competition.city;
    competition.poolLength = poolLength || competition.poolLength;
    competition.organizingClubId = organizingClubId || competition.organizingClubId;
    competition.status = status || competition.status;
    competition.events = events || competition.events;
    
    await competition.save();
    
    const updatedCompetition = await Competition.findById(competition._id)
      .populate('organizingClubId')
      .populate('events.eventId');
    
    res.json(updatedCompetition);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCompetition = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id);
    
    if (!competition) {
      return res.status(404).json({ message: 'Competencia no encontrada' });
    }
    
    competition.status = 'cancelled';
    await competition.save();
    
    res.json({ message: 'Competencia cancelada' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getCompetitionStats = async (req, res) => {
  try {
    const competition = await Competition.findById(req.params.id);
    
    if (!competition) {
      return res.status(404).json({ message: 'Competencia no encontrada' });
    }
    
    const totalResults = await Result.countDocuments({ competitionId: competition._id });
    const uniqueSwimmers = await Result.distinct('swimmerId', { competitionId: competition._id });
    const uniqueClubs = await Result.distinct('clubId', { competitionId: competition._id });
    
    await Competition.findByIdAndUpdate(competition._id, {
      totalParticipants: uniqueSwimmers.length,
      totalRaces: totalResults
    });
    
    res.json({
      totalResults,
      totalSwimmers: uniqueSwimmers.length,
      totalClubs: uniqueClubs.length
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCompetitions,
  getCompetition,
  createCompetition,
  updateCompetition,
  deleteCompetition,
  getCompetitionStats
};

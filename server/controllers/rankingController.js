const { Ranking, Result, Swimmer } = require('../models');

const calculatePoints = (position) => {
  const pointsMap = {
    1: 10,
    2: 8,
    3: 6,
    4: 5,
    5: 4,
    6: 3,
    7: 3,
    8: 3
  };
  
  return pointsMap[position] || 1;
};

const generateRanking = async (req, res) => {
  try {
    const { season, category, gender, eventId, rankingType } = req.body;
    
    const startDate = new Date(`${season}-01-01`);
    const endDate = new Date(`${season}-12-31`);
    
    let query = {
      date: { $gte: startDate, $lte: endDate },
      isDisqualified: false
    };
    
    if (category) query.category = category;
    if (gender) query.gender = gender;
    if (eventId) query.eventId = eventId;
    
    const results = await Result.find(query)
      .populate('swimmerId')
      .populate('clubId');
    
    const swimmerStats = {};
    
    results.forEach(result => {
      const swimmerId = result.swimmerId._id.toString();
      
      if (!swimmerStats[swimmerId]) {
        swimmerStats[swimmerId] = {
          swimmerId: result.swimmerId._id,
          swimmerName: result.swimmerName,
          clubId: result.clubId._id,
          clubName: result.clubName,
          totalPoints: 0,
          totalEvents: 0,
          bestTime: null,
          times: [],
          medals: { gold: 0, silver: 0, bronze: 0 }
        };
      }
      
      const stats = swimmerStats[swimmerId];
      stats.totalEvents++;
      stats.times.push(result.time);
      
      if (result.position) {
        stats.totalPoints += calculatePoints(result.position);
        
        if (result.position === 1) stats.medals.gold++;
        if (result.position === 2) stats.medals.silver++;
        if (result.position === 3) stats.medals.bronze++;
      }
      
      if (result.isPersonalBest) {
        stats.totalPoints += 2;
      }
      
      if (result.isRecord) {
        stats.totalPoints += 5;
      }
      
      if (!stats.bestTime || result.time < stats.bestTime) {
        stats.bestTime = result.time;
      }
    });
    
    const rankingsArray = Object.values(swimmerStats).map(stats => ({
      ...stats,
      averageTime: stats.times.reduce((a, b) => a + b, 0) / stats.times.length
    }));
    
    rankingsArray.sort((a, b) => b.totalPoints - a.totalPoints);
    
    const rankedData = rankingsArray.map((stats, index) => ({
      position: index + 1,
      swimmerId: stats.swimmerId,
      swimmerName: stats.swimmerName,
      clubId: stats.clubId,
      clubName: stats.clubName,
      totalPoints: stats.totalPoints,
      totalEvents: stats.totalEvents,
      bestTime: stats.bestTime,
      averageTime: stats.averageTime,
      medals: stats.medals,
      previousPosition: null,
      positionChange: 0
    }));
    
    const existingRanking = await Ranking.findOne({
      season,
      rankingType: rankingType || 'overall',
      category,
      gender,
      eventId
    });
    
    if (existingRanking) {
      rankedData.forEach(entry => {
        const previous = existingRanking.rankings.find(
          r => r.swimmerId.toString() === entry.swimmerId.toString()
        );
        if (previous) {
          entry.previousPosition = previous.position;
          entry.positionChange = previous.position - entry.position;
        }
      });
      
      existingRanking.rankings = rankedData;
      existingRanking.lastCalculated = new Date();
      existingRanking.startDate = startDate;
      existingRanking.endDate = endDate;
      await existingRanking.save();
      
      return res.json(existingRanking);
    }
    
    const ranking = await Ranking.create({
      season,
      period: 'annual',
      startDate,
      endDate,
      rankingType: rankingType || 'overall',
      category,
      gender,
      eventId,
      rankings: rankedData,
      lastCalculated: new Date()
    });
    
    res.status(201).json(ranking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRankings = async (req, res) => {
  try {
    const { season, category, gender, rankingType } = req.query;
    
    let query = { isActive: true };
    
    if (season) query.season = parseInt(season);
    if (category) query.category = category;
    if (gender) query.gender = gender;
    if (rankingType) query.rankingType = rankingType;
    
    const rankings = await Ranking.find(query)
      .populate('eventId')
      .sort({ season: -1, lastCalculated: -1 });
    
    res.json(rankings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRanking = async (req, res) => {
  try {
    const ranking = await Ranking.findById(req.params.id)
      .populate('eventId');
    
    if (!ranking) {
      return res.status(404).json({ message: 'Ranking no encontrado' });
    }
    
    res.json(ranking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  generateRanking,
  getRankings,
  getRanking
};

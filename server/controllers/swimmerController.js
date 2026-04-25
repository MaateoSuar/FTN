const { Swimmer, Club, Result } = require('../models');
const { calculateAge, assignCategory } = require('../utils/categoryHelper');

const getSwimmers = async (req, res) => {
  try {
    const { clubId, category, gender, search } = req.query;
    
    let query = { isActive: true };
    
    if (clubId) query.clubId = clubId;
    if (category) query.currentCategory = category;
    if (gender) query.gender = gender;
    
    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } }
      ];
    }
    
    const swimmers = await Swimmer.find(query)
      .populate('clubId')
      .sort({ lastName: 1, firstName: 1 });
    
    res.json(swimmers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSwimmer = async (req, res) => {
  try {
    const swimmer = await Swimmer.findById(req.params.id).populate('clubId');
    
    if (!swimmer) {
      return res.status(404).json({ message: 'Nadador no encontrado' });
    }
    
    const results = await Result.find({ swimmerId: swimmer._id })
      .populate('eventId')
      .populate('competitionId')
      .sort({ date: -1 })
      .limit(50);
    
    res.json({ swimmer, results });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createSwimmer = async (req, res) => {
  try {
    const { firstName, lastName, dateOfBirth, gender, clubId, profileImage, bio } = req.body;
    
    const age = calculateAge(dateOfBirth);
    const currentCategory = await assignCategory(age, gender);
    
    const swimmer = await Swimmer.create({
      firstName,
      lastName,
      dateOfBirth,
      gender,
      clubId,
      currentCategory,
      profileImage,
      bio
    });
    
    await Club.findByIdAndUpdate(clubId, { $inc: { totalSwimmers: 1 } });
    
    const populatedSwimmer = await Swimmer.findById(swimmer._id).populate('clubId');
    
    res.status(201).json(populatedSwimmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateSwimmer = async (req, res) => {
  try {
    const swimmer = await Swimmer.findById(req.params.id);
    
    if (!swimmer) {
      return res.status(404).json({ message: 'Nadador no encontrado' });
    }
    
    const { firstName, lastName, dateOfBirth, gender, clubId, profileImage, bio } = req.body;
    
    if (dateOfBirth) {
      const age = calculateAge(dateOfBirth);
      swimmer.currentCategory = await assignCategory(age, gender || swimmer.gender);
    }
    
    swimmer.firstName = firstName || swimmer.firstName;
    swimmer.lastName = lastName || swimmer.lastName;
    swimmer.dateOfBirth = dateOfBirth || swimmer.dateOfBirth;
    swimmer.gender = gender || swimmer.gender;
    swimmer.clubId = clubId || swimmer.clubId;
    swimmer.profileImage = profileImage || swimmer.profileImage;
    swimmer.bio = bio || swimmer.bio;
    
    await swimmer.save();
    
    const updatedSwimmer = await Swimmer.findById(swimmer._id).populate('clubId');
    
    res.json(updatedSwimmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteSwimmer = async (req, res) => {
  try {
    const swimmer = await Swimmer.findById(req.params.id);
    
    if (!swimmer) {
      return res.status(404).json({ message: 'Nadador no encontrado' });
    }
    
    swimmer.isActive = false;
    await swimmer.save();
    
    await Club.findByIdAndUpdate(swimmer.clubId, { $inc: { totalSwimmers: -1 } });
    
    res.json({ message: 'Nadador eliminado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getSwimmerStats = async (req, res) => {
  try {
    const swimmer = await Swimmer.findById(req.params.id);
    
    if (!swimmer) {
      return res.status(404).json({ message: 'Nadador no encontrado' });
    }
    
    const totalResults = await Result.countDocuments({ swimmerId: swimmer._id });
    const totalCompetitions = await Result.distinct('competitionId', { swimmerId: swimmer._id });
    
    const medals = await Result.aggregate([
      { $match: { swimmerId: swimmer._id, position: { $lte: 3 } } },
      { $group: {
        _id: '$position',
        count: { $sum: 1 }
      }}
    ]);
    
    const medalCount = {
      gold: medals.find(m => m._id === 1)?.count || 0,
      silver: medals.find(m => m._id === 2)?.count || 0,
      bronze: medals.find(m => m._id === 3)?.count || 0
    };
    
    res.json({
      totalResults,
      totalCompetitions: totalCompetitions.length,
      medals: medalCount,
      personalBests: swimmer.personalBests
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getSwimmers,
  getSwimmer,
  createSwimmer,
  updateSwimmer,
  deleteSwimmer,
  getSwimmerStats
};

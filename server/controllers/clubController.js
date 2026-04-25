const { Club, Swimmer, Result } = require('../models');

const getClubs = async (req, res) => {
  try {
    const clubs = await Club.find({ isActive: true }).sort({ name: 1 });
    res.json(clubs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ message: 'Club no encontrado' });
    }
    
    const swimmers = await Swimmer.find({ clubId: club._id, isActive: true })
      .sort({ lastName: 1, firstName: 1 });
    
    res.json({ club, swimmers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createClub = async (req, res) => {
  try {
    const { name, shortName, logo, colors, address, city, phone, email, website } = req.body;
    
    const clubExists = await Club.findOne({ name });
    if (clubExists) {
      return res.status(400).json({ message: 'El club ya existe' });
    }
    
    const club = await Club.create({
      name,
      shortName,
      logo,
      colors,
      address,
      city,
      phone,
      email,
      website
    });
    
    res.status(201).json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ message: 'Club no encontrado' });
    }
    
    const { name, shortName, logo, colors, address, city, phone, email, website } = req.body;
    
    club.name = name || club.name;
    club.shortName = shortName || club.shortName;
    club.logo = logo || club.logo;
    club.colors = colors || club.colors;
    club.address = address || club.address;
    club.city = city || club.city;
    club.phone = phone || club.phone;
    club.email = email || club.email;
    club.website = website || club.website;
    
    await club.save();
    
    res.json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ message: 'Club no encontrado' });
    }
    
    club.isActive = false;
    await club.save();
    
    res.json({ message: 'Club eliminado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClubStats = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    
    if (!club) {
      return res.status(404).json({ message: 'Club no encontrado' });
    }
    
    const totalSwimmers = await Swimmer.countDocuments({ clubId: club._id, isActive: true });
    
    const medals = await Result.aggregate([
      { $match: { clubId: club._id, position: { $lte: 3 } } },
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
    
    await Club.findByIdAndUpdate(club._id, {
      totalSwimmers,
      totalMedals: medalCount
    });
    
    res.json({
      totalSwimmers,
      medals: medalCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getClubs,
  getClub,
  createClub,
  updateClub,
  deleteClub,
  getClubStats
};

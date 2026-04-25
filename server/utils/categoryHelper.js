const calculateAge = (dateOfBirth) => {
  if (!dateOfBirth) return null;
  
  const today = new Date();
  const birthDate = new Date(dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  
  return age;
};

const assignCategory = async (age, gender) => {
  const { Category } = require('../models');
  
  const categories = await Category.find({
    isActive: true,
    ageMin: { $lte: age },
    ageMax: { $gte: age },
    $or: [
      { gender: 'BOTH' },
      { gender: gender }
    ]
  }).sort({ order: 1 });
  
  return categories.length > 0 ? categories[0].code : null;
};

module.exports = { calculateAge, assignCategory };

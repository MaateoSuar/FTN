const { Category } = require('../models');

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ isActive: true }).sort({ order: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createCategory = async (req, res) => {
  try {
    const { name, code, ageMin, ageMax, gender, description, order } = req.body;
    
    const categoryExists = await Category.findOne({ $or: [{ code }, { name }] });
    if (categoryExists) {
      return res.status(400).json({ message: 'La categoría ya existe' });
    }
    
    const category = await Category.create({
      name,
      code,
      ageMin,
      ageMax,
      gender,
      description,
      order
    });
    
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    
    const { name, code, ageMin, ageMax, gender, description, order } = req.body;
    
    category.name = name || category.name;
    category.code = code || category.code;
    category.ageMin = ageMin !== undefined ? ageMin : category.ageMin;
    category.ageMax = ageMax !== undefined ? ageMax : category.ageMax;
    category.gender = gender || category.gender;
    category.description = description || category.description;
    category.order = order !== undefined ? order : category.order;
    
    await category.save();
    
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    
    if (!category) {
      return res.status(404).json({ message: 'Categoría no encontrada' });
    }
    
    category.isActive = false;
    await category.save();
    
    res.json({ message: 'Categoría eliminada' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};

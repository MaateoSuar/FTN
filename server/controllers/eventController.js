const { Event } = require('../models');

const getEvents = async (req, res) => {
  try {
    const { stroke, distance, isRelay } = req.query;
    
    let query = { isActive: true };
    
    if (stroke) query.stroke = stroke;
    if (distance) query.distance = parseInt(distance);
    if (isRelay !== undefined) query.isRelay = isRelay === 'true';
    
    const events = await Event.find(query).sort({ order: 1, distance: 1 });
    
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const { name, distance, stroke, code, isRelay, relaySize, gender, order } = req.body;
    
    const eventExists = await Event.findOne({ code });
    if (eventExists) {
      return res.status(400).json({ message: 'El evento ya existe' });
    }
    
    const event = await Event.create({
      name,
      distance,
      stroke,
      code,
      isRelay,
      relaySize,
      gender,
      order
    });
    
    res.status(201).json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    
    const { name, distance, stroke, code, isRelay, relaySize, gender, order } = req.body;
    
    event.name = name || event.name;
    event.distance = distance || event.distance;
    event.stroke = stroke || event.stroke;
    event.code = code || event.code;
    event.isRelay = isRelay !== undefined ? isRelay : event.isRelay;
    event.relaySize = relaySize || event.relaySize;
    event.gender = gender || event.gender;
    event.order = order !== undefined ? order : event.order;
    
    await event.save();
    
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (!event) {
      return res.status(404).json({ message: 'Evento no encontrado' });
    }
    
    event.isActive = false;
    await event.save();
    
    res.json({ message: 'Evento eliminado' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent
};

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Club, Category, Event, User } = require('../models');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ftn-app');
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const clubs = [
  {
    name: 'Asociación Mitre',
    shortName: 'Mitre',
    colors: { primary: '#1e40af', secondary: '#3b82f6' },
    city: 'Tucumán'
  },
  {
    name: 'SEOC',
    shortName: 'SEOC',
    colors: { primary: '#dc2626', secondary: '#ef4444' },
    city: 'Tucumán'
  },
  {
    name: 'Azucena',
    shortName: 'Azucena',
    colors: { primary: '#16a34a', secondary: '#22c55e' },
    city: 'Tucumán'
  },
  {
    name: 'Salesianos',
    shortName: 'Salesianos',
    colors: { primary: '#9333ea', secondary: '#a855f7' },
    city: 'Tucumán'
  },
  {
    name: 'Central Córdoba',
    shortName: 'Central',
    colors: { primary: '#ea580c', secondary: '#f97316' },
    city: 'Tucumán'
  },
  {
    name: 'Tucumán de Gimnasia',
    shortName: 'TdG',
    colors: { primary: '#0891b2', secondary: '#06b6d4' },
    city: 'Tucumán'
  }
];

const categories = [
  { name: 'Infantil 1', code: 'INF1', ageMin: 8, ageMax: 9, gender: 'BOTH', order: 1 },
  { name: 'Infantil 2', code: 'INF2', ageMin: 10, ageMax: 11, gender: 'BOTH', order: 2 },
  { name: 'Menores A', code: 'MENA', ageMin: 12, ageMax: 13, gender: 'BOTH', order: 3 },
  { name: 'Menores B', code: 'MENB', ageMin: 14, ageMax: 15, gender: 'BOTH', order: 4 },
  { name: 'Juvenil A', code: 'JUVA', ageMin: 16, ageMax: 17, gender: 'BOTH', order: 5 },
  { name: 'Juvenil B', code: 'JUVB', ageMin: 18, ageMax: 19, gender: 'BOTH', order: 6 },
  { name: 'Mayores', code: 'MAY', ageMin: 20, ageMax: 34, gender: 'BOTH', order: 7 },
  { name: 'Master', code: 'MAS', ageMin: 35, ageMax: 99, gender: 'BOTH', order: 8 }
];

const events = [
  { name: '50m Libres', distance: 50, stroke: 'Libres', code: '50L', order: 1 },
  { name: '100m Libres', distance: 100, stroke: 'Libres', code: '100L', order: 2 },
  { name: '200m Libres', distance: 200, stroke: 'Libres', code: '200L', order: 3 },
  { name: '400m Libres', distance: 400, stroke: 'Libres', code: '400L', order: 4 },
  { name: '800m Libres', distance: 800, stroke: 'Libres', code: '800L', order: 5 },
  { name: '1500m Libres', distance: 1500, stroke: 'Libres', code: '1500L', order: 6 },
  
  { name: '50m Espalda', distance: 50, stroke: 'Espalda', code: '50E', order: 7 },
  { name: '100m Espalda', distance: 100, stroke: 'Espalda', code: '100E', order: 8 },
  { name: '200m Espalda', distance: 200, stroke: 'Espalda', code: '200E', order: 9 },
  
  { name: '50m Pecho', distance: 50, stroke: 'Pecho', code: '50P', order: 10 },
  { name: '100m Pecho', distance: 100, stroke: 'Pecho', code: '100P', order: 11 },
  { name: '200m Pecho', distance: 200, stroke: 'Pecho', code: '200P', order: 12 },
  
  { name: '50m Mariposa', distance: 50, stroke: 'Mariposa', code: '50M', order: 13 },
  { name: '100m Mariposa', distance: 100, stroke: 'Mariposa', code: '100M', order: 14 },
  { name: '200m Mariposa', distance: 200, stroke: 'Mariposa', code: '200M', order: 15 },
  
  { name: '200m Combinado', distance: 200, stroke: 'Combinado', code: '200C', order: 16 },
  { name: '400m Combinado', distance: 400, stroke: 'Combinado', code: '400C', order: 17 },
  
  { name: '4x50m Libres', distance: 50, stroke: 'Libres', code: '4x50L', isRelay: true, relaySize: 4, order: 18 },
  { name: '4x100m Libres', distance: 100, stroke: 'Libres', code: '4x100L', isRelay: true, relaySize: 4, order: 19 },
  { name: '4x50m Combinado', distance: 50, stroke: 'Combinado', code: '4x50C', isRelay: true, relaySize: 4, order: 20 },
  { name: '4x100m Combinado', distance: 100, stroke: 'Combinado', code: '4x100C', isRelay: true, relaySize: 4, order: 21 }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('Clearing existing data...');
    await Club.deleteMany({});
    await Category.deleteMany({});
    await Event.deleteMany({});
    
    console.log('Seeding clubs...');
    const createdClubs = await Club.insertMany(clubs);
    console.log(`${createdClubs.length} clubs created`);
    
    console.log('Seeding categories...');
    const createdCategories = await Category.insertMany(categories);
    console.log(`${createdCategories.length} categories created`);
    
    console.log('Seeding events...');
    const createdEvents = await Event.insertMany(events);
    console.log(`${createdEvents.length} events created`);
    
    console.log('Creating admin user...');
    const adminUser = await User.create({
      email: 'admin@ftn.com',
      password: 'admin123',
      firstName: 'Admin',
      lastName: 'FTN',
      role: 'admin'
    });
    console.log('Admin user created:', adminUser.email);
    
    console.log('\n✅ Database seeded successfully!');
    console.log('\nAdmin credentials:');
    console.log('Email: admin@ftn.com');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();

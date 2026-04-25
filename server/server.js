const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/swimmers', require('./routes/swimmerRoutes'));
app.use('/api/clubs', require('./routes/clubRoutes'));
app.use('/api/competitions', require('./routes/competitionRoutes'));
app.use('/api/results', require('./routes/resultRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));
app.use('/api/rankings', require('./routes/rankingRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'FTN API is running' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

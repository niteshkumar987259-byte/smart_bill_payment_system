const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const billRoutes = require('./routes/billRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bills', billRoutes);

// Database Connection
connectDB();

app.get('/', (req, res) => {
  res.send('Smart Bill Payment System API is running...');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const mongoose = require('mongoose');

/**
 * Connect to MongoDB.
 * Tries Atlas first; falls back to mongodb-memory-server for local dev.
 */
const connectDB = async () => {
  // Try Atlas first
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return;
  } catch (error) {
    console.error(`❌ Atlas MongoDB failed: ${error.message}`);
    console.log('🔄 Falling back to in-memory MongoDB...');
  }

  // Fallback: in-memory MongoDB
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri();
    const conn = await mongoose.connect(uri);
    console.log(`✅ In-Memory MongoDB running: ${conn.connection.host}`);
    console.log('⚠️  Data will NOT persist between restarts (dev mode).');
  } catch (memErr) {
    console.error(`❌ In-memory MongoDB also failed: ${memErr.message}`);
    console.log('⚠️  Running without DB – some features will be limited.');
  }
};

module.exports = connectDB;

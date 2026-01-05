import mongoose from 'mongoose';

const getMongoUri = () => {
  return (
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    process.env.DATABASE_URL ||
    'mongodb://127.0.0.1:27017/bank-aggregator'
  );
};

const maskMongoUri = (uri) => {
  try {
    const parsed = new URL(uri);
    if (parsed.password) parsed.password = '***';
    if (parsed.username) parsed.username = '***';
    return parsed.toString();
  } catch {
    return uri;
  }
};

const connectDB = async () => {
  try {
    const mongoURI = getMongoUri();

    await mongoose.connect(mongoURI);

    console.log('✅ MongoDB connected successfully');
    return mongoose.connection;
  } catch (error) {
    const mongoURI = getMongoUri();
    console.error('❌ MongoDB connection failed:', error.message);
    console.error(`   Tried: ${maskMongoUri(mongoURI)}`);
    console.error(
      '   Fix: start MongoDB locally or set MONGODB_URI / MONGO_URI / DATABASE_URL'
    );
    process.exit(1);
  }
};

export default connectDB;

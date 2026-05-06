import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error('Database connection failed: MONGO_URI is not set in environment (.env).');
      process.exit(1);
    }

    const prefix = mongoUri.slice(0, 18);
    console.log(`MongoDB env check (prefix): ${prefix}`);

    const conn = await mongoose.connect(mongoUri);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
};

export default connectDB;



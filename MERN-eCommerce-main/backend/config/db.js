import mongoose from 'mongoose';
import 'dotenv/config';

const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from your .env
    const connection = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(
      `✅ MongoDB connected successfully: ${connection.connection.host}, DB: ${connection.connection.name}`
    );

    return connection;
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    process.exit(1); // Exit process if DB connection fails
  }
};

export default connectDB;

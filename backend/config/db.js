const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // We don't need additional options like useNewUrlParser or useUnifiedTopology in Mongoose 6+
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    // Exit process with failure code to prevent app from running without a database
    process.exit(1);
  }
};

module.exports = connectDB;

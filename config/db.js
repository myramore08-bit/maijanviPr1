const mongoose = require("mongoose");

const connectDB = async (url) => {
  if (!url) {
    throw new Error("MongoDB URL is not defined. Check your .env file.");
  }

  try {
    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
};

module.exports = connectDB;
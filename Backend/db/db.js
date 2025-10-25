const { log } = require("console");
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB is running");
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = connectDB;

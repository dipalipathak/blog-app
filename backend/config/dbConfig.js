const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log("DB CONNECTED :",conn.connection.host);
  } catch (error) {
    console.log("DB CONNECTION FAILED :" ,error.message);
  }
};

module.exports = connectDB;

const mongoose = require('mongoose');

const connectDB = async(req, res)=>{
    mongoose.connect(process.env.MONGODB);
    console.log("Successfully connected to mongodb");
}

module.exports = connectDB


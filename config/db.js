const mongoose = require('mongoose');

// 1. Cambiamos [] por () 
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected successfully');
    } catch (err) { // 3. Corregimos 'Cath' por 'catch'
        console.error('MongoDB connection error:', err);
        process.exit(1);    
    }
};

module.exports = connectDB;
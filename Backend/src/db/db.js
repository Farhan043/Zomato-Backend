const mongoose = require('mongoose');


function connectDB() {
     mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('mongoDb connected...');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB', err);
    });
}
module.exports = connectDB;
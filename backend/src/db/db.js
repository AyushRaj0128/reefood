// filepath: c:\Users\Asus\OneDrive\Documents\frontend practice\foodproject\backend\src\db\db.js
const mongoose = require('mongoose');

function connectDB() {
    console.log("Trying to connect to MongoDB...");
    mongoose.connect("mongodb://localhost:27017/food-view")
        .then(() => {
            console.log("DB connected");
        })
        .catch((err) => {
            console.log("DB connection error: ", err);
        });
}
module.exports = connectDB;
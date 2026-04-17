const mongoose = require('mongoose');
const Listing = require('../models/listing.js');
const initData = require('./data.js');
const MONGO_URL='mongodb://localhost:27017/wanderlust';
async function main(){
    await mongoose.connect(MONGO_URL);
    console.log('Connected to MongoDB');
}
main().then(() => {
    console.log('Main function completed successfully');
}).catch(err => {
    console.log(err);
});
async function seedDB(){
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log('Database seeded successfully');
}
seedDB();

const mongoose = require('mongoose');
const {DB} = require('../config');
const Task = require('./Task')

start = async()=>{
    await mongoose.connect(`mongodb://localhost:27017/${DB}`)
}

start()

module.exports = {
    Task
}

console.log();
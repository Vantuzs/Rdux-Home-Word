const mongoose = require('mongoose');
const {Schema} = mongoose

const taskSchema = new Schema({
    body: {
        type: String,
        required: true
    },
    isDone: {
        type: Boolean,
        default: false
    }
})

const Task = mongoose.model('Task',taskSchema);

module.exports = Task;
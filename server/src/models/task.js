const mongoose = require("mongoose");


const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["backlog", "todo", "in_progress", "done"],
        default: "todo"
    },
    deadline: {
        type: Date
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "low"
    },
    rank: {
        type: Number,
        required: true
    },
    boardId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Board"
    }
}, { timestamps: true });


const Task = mongoose.Schema("Task", taskSchema)
module.exports.Task = Task;
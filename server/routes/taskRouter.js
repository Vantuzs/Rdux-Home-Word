const taskRouter = require('express').Router()
const TaskController = require('../controllers/Task.controller');

taskRouter
.route('/')
.get(TaskController.getAllTasks)
.post(TaskController.createTask)

taskRouter
.route('/:id')
.get(TaskController.getTaskById)
.put(TaskController.updateTasksBuId)
.delete(TaskController.deleteTaskById)

module.exports = taskRouter
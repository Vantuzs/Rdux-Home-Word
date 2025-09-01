const {Task} = require('../models')


module.exports.createTask = async (req,res,next) =>{
    try {
        const {body} = req;

        const createdTask = await Task.create(body);

        if(!createdTask){
            return res.status(400).send('Created task failed')
        }

        return res.status(201).send(createdTask)
    } catch (error) {
        next(error)
    }
}

module.exports.getAllTasks = async(req,res,next) =>{
    try {
        const allTasks = await Task.find();

        if(!allTasks){
            return res.status(404).send('Tasks not found =(')
        }

        return res.status(200).send(allTasks)
    } catch (error) {
        next(error)
    }
}

module.exports.getTaskById = async(req,res,next) =>{
    try {
        const {params: {id}} = req

        const findTask = await Task.findById(id);

        if(!findTask){
            return res.status(404).send('Task not found =(')
        }

        return res.status(200).send(findTask)
    } catch (error) {
        next(error)
    }
}

module.exports.updateTasksBuId = async(req,res,next) =>{
    try {
        const {body,params: {id}} = req;
        
        const updatedTask = await Task.findByIdAndUpdate(id,body);

        if(!updatedTask){
            return res.status(404).send('Task not found =(');
        }
        console.log(1);
        return res.status(200).send(updatedTask)
    } catch (error) {
        next(error)
    }
}


module.exports.deleteTaskById = async(req,res,next) =>{
    try {
        const {params: {id}} = req;
        
        const deletedTask = await Task.findByIdAndDelete(id);

        if(!deletedTask){
            return res.status(404).send('Task not found =(');
        }

        return res.status(200).send(deletedTask)
    } catch (error) {
        next(error)
    }
}
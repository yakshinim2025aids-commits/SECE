const Task = require('../models/Task');

const createTask = async (req, res,next) => {
    try {
        const { title, description,status,priority } = req.body;

        const task = await Task.create({
            title,
            description,
            status,
            priority,
            user:req.user.id
        });
        await task.populate('user', 'name email');

        res.status(201).json({
            msg: "Task created successfully",
            data: task
        });
    }
    catch (error) {
        next(error);

    }
};
const getTasks = async (req, res,next) => {
    try {
        const tasks = await Task.find({ user: req.user.id }).populate('user', 'name email');
        res.status(200).json({data: tasks});
    } catch (error) {
        next(error)
    }
};
const getTaskById = async (req, res,next) => {
    try {
        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        }).populate('user', 'name email');
        if(!task){
            return res.status(404).json({msg:"Task not found"});
        }
        res.status(200).json({data: task});
    } catch (error) {
        next(error)
    }
};
const updateTask=async(req,res,next)=>{
    try{
        const updates = {};
        for (const field of ['title', 'description', 'status', 'priority']) {
            if (Object.prototype.hasOwnProperty.call(req.body, field)) {
                updates[field] = req.body[field];
            }
        }
        const task=await Task.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        ).populate('user', 'name email');
        if(!task){
            return res.status(404).json({msg:"Task not found"});
        }
         res.status(200).json({msg:"Task updated successfully",data:task})
    }
    catch(error){
         next(error)
         
    }
}
const deleteTask=async(req,res,next)=>{
    try{
       const task=await Task.findOneAndDelete({
           _id: req.params.id,
           user: req.user.id
       });
       if(!task){
            return res.status(404).json({msg:"Task not found"});
        }
         res.status(200).json({msg:"Task deleted successfully",data:task})
    }
    catch(error){
        next(error)
    }
    
}
module.exports = { createTask, getTasks, getTaskById,updateTask,deleteTask};
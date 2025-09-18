const Task = require("../model/TaskModel");

// CREATE A NEW TASK

const createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate, completed, } = req.body;
        const task = new Task({
            title,
            description,
            priority,
            dueDate,
            completed: completed === 'yes' || completed === true,
            owner: req.user.userId


        });
        const saved = await task.save();
        res.status(201).json({ success: true, task: saved });


    } catch (err) {
        console.error(err.message);
        res.status(400).json({ success: false, message: err.message });
    }
}
//GET ALL TASK FOR LOGGED - IN USER
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ owner: req.user.userId }).sort({ createdAt: -1 });
        res.json({ success: true, tasks });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ success: false, message: err.message });

    }
}
//GET SINGLE TASK BY ID
const getTaskById = async (req, res) => {
    try {
        const task = await Task.findOne({ _id: req.params.id, owner: req.user.userId });
        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })

        }
          res.status(200).json({success:true, task});

    } catch (err){
        console.error(err.message);
        res.status(500).json({success:false, message: err.message});
         
    }
}
//UPDATE A TASK
const updateTask = async(req,res)=>{
    try{
        const data = { ...req.body};
        if(data.completed !== undefined){
            data.completed = data.completed === 'yes' || data.completed === true;

        } 
        const updated = await Task.findOneAndUpdate(
            {_id: req.params.id, owner: req.user.userId},
            data,
            {new:true, runValidators:true}

        )
        if(!updated) {
            return res.status(404).json({success:false, message:"Task not found or not yours"});

        }
        res.json({success:true, task: updated});
         
    }catch(err){
        console.log(err.message);
        res.status(500).json({success:false, message:err.message});

    }

}
//DELETE A TASK

const deleteTask = async(req, res)=>{
    try{
        const deleted = await Task.findOneAndDelete({_id: req.params.id, owner: req.user.userId});
        if(!deleted){
            return res.status(404).json({success:false, message:"Task not found or not yours"});

        }
        res.status(200).json({success:true, message:"Task deleted"});
    } catch(err){
        console.error(err.message)
        res.status(500).json({success:false, message:err.message});

    }
}

const deleteAllTasks = async (req, res) => {
  try {
    const result = await Task.deleteMany({ user: req.user.id });
    res.json({
      message: "All tasks deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {createTask,getTasks,getTaskById,updateTask,deleteTask,deleteAllTasks}

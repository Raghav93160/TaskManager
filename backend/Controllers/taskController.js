const Task = require("../Models/Task");

const creatTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    const newTask = await Task.create({
      title,
      description,
    });

    res.status(200).json({
      newTask,
      status: true,
      message: "Task Created Successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getAllTask = async (req, res) => {
  try {
    const getTask = await Task.find().sort({ createdAt: -1 }).lean().exec();

    res.status(200).json({
      getTask,
      status: true,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const showTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    const showMyTask = await Task.findById(taskId).lean().exec();
    res.status(200).json({
      status: true,
      showMyTask,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const updateTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { title, description, status } = req.body;
    const updateMyTask = await Task.findByIdAndUpdate(
      taskId,
      {
        title,
        description,
        status,
      },
      { new: true }
    );
    res.status(200).json({
      status: true,
      updateMyTask,
      message: " Task updated Successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { taskId } = req.params;

    await Task.findByIdAndDelete(taskId);

    res.status(200).json({
      status: true,
      message: " Task deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// Export all controllers
module.exports = {
  creatTask,
  getAllTask,
  showTask,
  updateTask,
  deleteTask,
};

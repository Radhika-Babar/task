const Task = require("../models/task.model");

const createTaskService = async (data, userId) => {
  return await Task.create({ ...data, user: userId });
};

async function getTasksService(user) {
  if (user.role === "admin") {
    return await Task.find();
  }
  return await Task.find({ user: user._id });
}

async function updateTaskService(taskId, data) {
  return await Task.findByIdAndUpdate(taskId, data, { new: true });
}

async function deleteTaskService(taskId) {
  return await Task.findByIdAndDelete(taskId);
}

module.exports = {
  createTaskService,
  getTasksService,   
  updateTaskService,
  deleteTaskService
};
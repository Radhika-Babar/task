const taskService = require("../services/task.service");
const AppError = require("../utils/AppError");

// CREATE TASK
async function createTask(req, res, next) {
  try {
    const task = await taskService.createTaskService(req.body, req.user.id);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });

  } catch (error) {
    next(error); 
  }
}

// GET TASKS
async function getTasks(req, res, next) {
  try {
    const tasks = await taskService.getTasksService(req.user);

    res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: tasks
    });

  } catch (error) {
    next(error);
  }
}

// UPDATE TASK
async function updateTask(req, res, next) {
  try {
    const task = await taskService.updateTaskService(
      req.params.id,
      req.body,
      { returnDocument: "after" }
    );

    if (!task) {
      return next(new AppError("Task not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });

  } catch (error) {
    next(error);
  }
}

// DELETE TASK
async function deleteTask(req, res, next) {
  try {
    const task = await taskService.deleteTaskService(req.params.id);

    if (!task) {
      return next(new AppError("Task not found", 404));
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });

  } catch (error) {
    next(error);
  }
}

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask
};
import * as taskService from "../services/task.service.js";

//create task
export const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.body, req.user._id);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

// generate tasts
export const getTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.getTasks(req.user._id);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

// update task
export const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(
      req.params.id,
      req.body,
      req.user._id
    );
    res.json(task);
  } catch (err) {
    next(err);
  }
};

//delete task
export const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(req.params.id, req.user._id);
    res.json({ message: "Deleted" });
  } catch (err) {
    next(err);
  }
};


export const markComplete = async (req, res, next) => {
  try {
    const task = await taskService.markComplete(
      req.params.id,
      req.user._id
    );
    res.json(task);
  } catch (err) {
    next(err);
  }
};
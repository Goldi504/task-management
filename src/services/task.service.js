import Task from "../models/task.model.js";

export const createTask = async (data, userId) => {
  return await Task.create({ ...data, user: userId });
};

export const getTasks = async (userId) => {
  return await Task.find({ user: userId });
};

export const updateTask = async (id, data, userId) => {
  return await Task.findOneAndUpdate(
    { _id: id, user: userId },
    data,
    { new: true }
  );
};

export const deleteTask = async (id, userId) => {
  return await Task.findOneAndDelete({ _id: id, user: userId });
};

export const markComplete = async (id, userId) => {
  const task = await Task.findOne({ _id: id, user: userId });

  if (!task) throw new Error("Task not found");
  if (task.completed) throw new Error("Already completed");

  task.completed = true;
  await task.save();

  return task;
};
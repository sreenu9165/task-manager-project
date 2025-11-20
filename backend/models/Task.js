const mongoose = require("mongoose");

// Global in-memory store (persists for server lifetime)
const taskStore = [];
let idCounter = 1;

const TaskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

let Task;

// Try to use MongoDB if available, otherwise use in-memory storage
if (mongoose.connection.readyState === 0) {
  // Not connected - use in-memory storage
  Task = {
    create: async function (data) {
      const id = idCounter++;
      const task = {
        _id: id,
        ...data,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      taskStore.push(task);
      return task;
    },
    find: async function () {
      return taskStore.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
    },
    findById: async function (id) {
      return taskStore.find((t) => t._id == id);
    },
    findByIdAndUpdate: async function (id, data) {
      const task = taskStore.find((t) => t._id == id);
      if (!task) return null;
      Object.assign(task, data, { updatedAt: new Date() });
      return task;
    },
    findByIdAndDelete: async function (id) {
      const idx = taskStore.findIndex((t) => t._id == id);
      if (idx === -1) return null;
      const task = taskStore[idx];
      taskStore.splice(idx, 1);
      return task;
    },
  };
} else {
  // Use Mongoose model
  try {
    Task = mongoose.model("Task");
  } catch (e) {
    Task = mongoose.model("Task", TaskSchema);
  }
}

module.exports = Task;

import Task from "../models/Task.js";

// @route GET /api/tasks
export const getTasks = async (req, res) => {
  try {
    const { status, priority, subject } = req.query;
    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (subject) filter.subject = subject;

    const tasks = await Task.find(filter).sort({ dueDate: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route POST /api/tasks
export const createTask = async (req, res) => {
  try {
    const { title, description, subject, dueDate, priority, status } = req.body;
    if (!title || !dueDate) {
      return res.status(400).json({ message: "Title and due date are required" });
    }
    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      subject,
      dueDate,
      priority,
      status,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route PUT /api/tasks/:id
export const updateTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });

    Object.assign(task, req.body);
    await task.save();
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route DELETE /api/tasks/:id
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @route GET /api/tasks/stats
export const getTaskStats = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });

    const byStatus = { Pending: 0, "In Progress": 0, Completed: 0 };
    const byPriority = { Low: 0, Medium: 0, High: 0 };
    let overdue = 0;
    const now = new Date();

    tasks.forEach((t) => {
      byStatus[t.status] = (byStatus[t.status] || 0) + 1;
      byPriority[t.priority] = (byPriority[t.priority] || 0) + 1;
      if (t.status !== "Completed" && new Date(t.dueDate) < now) overdue++;
    });

    res.json({
      total: tasks.length,
      byStatus,
      byPriority,
      overdue,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

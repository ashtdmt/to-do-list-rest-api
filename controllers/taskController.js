const Task = require('../models/Task');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Public
exports.createTask = async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    // Validation: Title is required
    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Task title is required and cannot be empty.',
      });
    }

    if (title.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Task title cannot exceed 100 characters.',
      });
    }

    const newTask = await Task.create({
      title,
      description,
      isCompleted,
      dueDate,
    });

    return res.status(201).json({
      success: true,
      data: newTask,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Retrieve all tasks (supports query filtering e.g. ?completed=true)
// @route   GET /api/tasks
// @access  Public
exports.getTasks = async (req, res, next) => {
  try {
    const filter = {};

    // Optional query parameter filtering for completion status
    if (req.query.completed !== undefined) {
      filter.isCompleted = req.query.completed === 'true';
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get individual task by ID
// @route   GET /api/tasks/:id
// @access  Public
exports.getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    // If invalid ObjectId format passed
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }
    next(error);
  }
};

// @desc    Update task details
// @route   PUT /api/tasks/:id or PATCH /api/tasks/:id
// @access  Public
exports.updateTask = async (req, res, next) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }

    // Validation if title is provided in update
    if (req.body.title !== undefined && (typeof req.body.title !== 'string' || req.body.title.trim() === '')) {
      return res.status(400).json({
        success: false,
        error: 'Task title cannot be empty.',
      });
    }

    task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      data: task,
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }
    next(error);
  }
};

// @desc    Delete task resource
// @route   DELETE /api/tasks/:id
// @access  Public
exports.deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }

    await task.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Task resource successfully removed from database.',
      data: {},
    });
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        error: `Resource not found with ID of ${req.params.id}`,
      });
    }
    next(error);
  }
};

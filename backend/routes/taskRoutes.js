const express = require('express');
const router = express.Router();

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const {
  createTaskValidationRules,
  updateTaskValidationRules,
  taskIdValidationRules,
} = require('../validators/taskValidator');

const validateRequest = require('../middleware/validateRequest');
const protect = require('../middleware/authMiddleware');

// All routes below require a valid JWT (protect runs on every route in this router)
router.use(protect);

// @route   POST /api/v1/tasks
// @desc    Create a new task
// @access  Private (any authenticated user)
/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Create a new task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title: { type: string, example: Finish backend assignment }
 *               description: { type: string, example: Implement CRUD and auth }
 *               status: { type: string, enum: [pending, in-progress, completed] }
 *     responses:
 *       201:
 *         description: Task created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 task:
 *                   $ref: '#/components/schemas/Task'
 *       400:
 *         description: Validation failed
 *       401:
 *         description: Not authorized, no or invalid token
 */
router.post('/', createTaskValidationRules, validateRequest, createTask);

// @route   GET /api/v1/tasks
// @desc    Get all tasks (own tasks for users, all tasks for admins)
// @access  Private
/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Get all tasks (own tasks for regular users, all tasks for admins)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 count: { type: integer, example: 2 }
 *                 tasks:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Task'
 *       401:
 *         description: Not authorized, no or invalid token
 */
router.get('/', getTasks);

// @route   GET /api/v1/tasks/:id
// @desc    Get a single task by ID (owner or admin only)
// @access  Private
/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Get a single task by ID (owner or admin only)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: Task MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Task found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 task:
 *                   $ref: '#/components/schemas/Task'
 *       403:
 *         description: Access denied - not the owner or an admin
 *       404:
 *         description: Task not found
 */
router.get('/:id', taskIdValidationRules, validateRequest, getTaskById);

// @route   PUT /api/v1/tasks/:id
// @desc    Update a task (owner only)
// @access  Private
/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Update a task (owner only - admins do not get an edit bypass)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: Task MongoDB ObjectId
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title: { type: string }
 *               description: { type: string }
 *               status: { type: string, enum: [pending, in-progress, completed] }
 *     responses:
 *       200:
 *         description: Task updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean, example: true }
 *                 task:
 *                   $ref: '#/components/schemas/Task'
 *       403:
 *         description: Access denied - you can only edit your own tasks
 *       404:
 *         description: Task not found
 */
router.put('/:id', updateTaskValidationRules, validateRequest, updateTask);

// @route   DELETE /api/v1/tasks/:id
// @desc    Delete a task (owner can delete own; admin can delete any)
// @access  Private
/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task (owner can delete their own; admin can delete any task)
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *         description: Task MongoDB ObjectId
 *     responses:
 *       200:
 *         description: Task deleted successfully
 *       403:
 *         description: Access denied - you can only delete your own tasks
 *       404:
 *         description: Task not found
 */
router.delete('/:id', taskIdValidationRules, validateRequest, deleteTask);

module.exports = router;
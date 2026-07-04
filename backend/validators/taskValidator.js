const { body, param } = require('express-validator');

const ALLOWED_STATUSES = ['pending', 'in-progress', 'completed'];

// Rules for POST /api/v1/tasks
const createTaskValidationRules = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),

  body('status')
    .optional()
    .isIn(ALLOWED_STATUSES)
    .withMessage(`Status must be one of: ${ALLOWED_STATUSES.join(', ')}`),
];

// Rules for PUT /api/v1/tasks/:id
const updateTaskValidationRules = [
  param('id').isMongoId().withMessage('Invalid task ID format'),

  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Title must be between 3 and 100 characters'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),

  body('status')
    .optional()
    .isIn(ALLOWED_STATUSES)
    .withMessage(`Status must be one of: ${ALLOWED_STATUSES.join(', ')}`),
];

// Rules for routes that only need a valid :id param (GET one, DELETE)
const taskIdValidationRules = [
  param('id').isMongoId().withMessage('Invalid task ID format'),
];

module.exports = {
  createTaskValidationRules,
  updateTaskValidationRules,
  taskIdValidationRules,
};
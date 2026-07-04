const { validationResult } = require('express-validator');

// Runs after express-validator rule chains. If any rule failed, responds with
// a 400 and a clean list of field-level error messages. Otherwise, passes through.
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  next();
};

module.exports = validateRequest;
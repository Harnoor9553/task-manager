// Factory function: returns middleware that only allows the given roles through.
// Must run AFTER the `protect` middleware, since it relies on req.user being set.
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized, no user context found',
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied: role '${req.user.role}' is not permitted to perform this action`,
      });
    }

    next();
  };
};

module.exports = authorize;
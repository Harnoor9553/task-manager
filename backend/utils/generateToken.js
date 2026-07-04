const jwt = require('jsonwebtoken');

// Generates a signed JWT containing the user's id and role.
// Keeping the payload minimal (no email/name) reduces token size and avoids
// embedding data that could go stale if the user updates their profile.
const generateToken = (userId, role) => {
  return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

module.exports = generateToken;
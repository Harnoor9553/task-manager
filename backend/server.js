require('dotenv').config();

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const swaggerSpec = require('./swagger/swaggerConfig');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

// --- Core middleware ---
console.log("CLIENT_ORIGIN =", JSON.stringify(process.env.CLIENT_ORIGIN));
app.use(
  cors({
    origin: "https://task-manager-gp7lw2l2z-harnoor-s-projects.vercel.app",
    credentials: true,
  })
);
app.use(express.json()); // parses incoming JSON request bodies into req.body

// --- Health check (useful for deployment platforms and quick sanity checks) ---
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is running' });
});

// --- Swagger docs UI (interactive API documentation) ---
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- Routes ---
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/tasks', taskRoutes);

// --- Error handling (must be registered LAST) ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB first, then start listening for requests.
// This prevents the server from accepting traffic before the DB is ready.
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
};

startServer();

module.exports = app;
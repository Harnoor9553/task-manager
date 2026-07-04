import axiosInstance from './axiosInstance';

// GET /api/v1/tasks
export const getTasks = async () => {
  const response = await axiosInstance.get('/tasks');
  return response.data;
};

// GET /api/v1/tasks/:id
export const getTaskById = async (id) => {
  const response = await axiosInstance.get(`/tasks/${id}`);
  return response.data;
};

// POST /api/v1/tasks
export const createTask = async (taskData) => {
  const response = await axiosInstance.post('/tasks', taskData);
  return response.data;
};

// PUT /api/v1/tasks/:id
export const updateTask = async (id, taskData) => {
  const response = await axiosInstance.put(`/tasks/${id}`, taskData);
  return response.data;
};

// DELETE /api/v1/tasks/:id
export const deleteTask = async (id) => {
  const response = await axiosInstance.delete(`/tasks/${id}`);
  return response.data;
};
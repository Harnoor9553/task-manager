import axiosInstance from './axiosInstance';

// POST /api/v1/auth/register
export const registerUser = async (name, email, password) => {
  const response = await axiosInstance.post('/auth/register', {
    name,
    email,
    password,
  });
  return response.data;
};

// POST /api/v1/auth/login
export const loginUser = async (email, password) => {
  const response = await axiosInstance.post('/auth/login', {
    email,
    password,
  });
  return response.data;
};
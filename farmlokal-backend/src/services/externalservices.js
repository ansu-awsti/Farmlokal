import axios from 'axios';
import { AppError } from '../utils/appError.js';

const apiClient = axios.create({
  baseURL: 'https://api.external-service.com',
  timeout: 5000, // 5 second timeout
});

export const getExternalData = async () => {
  try {
    const response = await apiClient.get('/data');
    return response.data;
  } catch (error) {
    // Graceful fallback or custom error
    throw new AppError('External service temporarily unavailable', 503);
  }
};
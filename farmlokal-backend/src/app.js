import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';

import productRoutes from './routes/productRoutes.js';
import { errorHandler } from './middlewares/errorHandler.js';

const app = express();

// Security & Performance Middlewares
app.use(helmet()); // Sets security headers
app.use(cors());
app.use(express.json());
app.use(compression()); // Gzip compression for faster responses

// Rate Limiting: Prevent Brute Force
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per window
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Routes
app.use('/api/products', productRoutes);

// Global Error Handler
app.use(errorHandler);

export default app;
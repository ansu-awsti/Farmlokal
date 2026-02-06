import express from 'express';
import * as productController from '../controllers/productController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

// Public route with caching
router.get('/', productController.getProducts);

// Protected route example
router.post('/', protect, productController.createProduct);

export default router;
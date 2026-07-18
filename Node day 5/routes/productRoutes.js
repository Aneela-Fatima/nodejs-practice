import express from 'express';
import { getProductById, getAllProducts } from '../controllers/productController.js';

const router = express.Router();

// Define product paths and map them to controller actions
router.get('/', getAllProducts);
router.get('/:productId', getProductById);

export default router;
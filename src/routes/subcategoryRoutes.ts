import express from 'express';
import {
  getSubcategories,
  getSubcategoryById,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory
} from '../controllers/subcategoryController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getSubcategories)
  .post(protect, createSubcategory);

router.route('/:id')
  .get(getSubcategoryById)
  .put(protect, updateSubcategory)
  .delete(protect, deleteSubcategory);

export default router;


import express from 'express';
import {
  getStones,
  getStoneById,
  createStone,
  updateStone,
  deleteStone
} from '../controllers/stoneController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getStones)
  .post(protect, createStone);

router.route('/:id')
  .get(getStoneById)
  .put(protect, updateStone)
  .delete(protect, deleteStone);

export default router;


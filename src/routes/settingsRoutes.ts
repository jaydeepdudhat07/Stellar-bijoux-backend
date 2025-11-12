import express from 'express';
import {
  getSettings,
  getSettingByKey,
  updateSetting,
  deleteSetting
} from '../controllers/settingsController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/')
  .get(getSettings)
  .put(protect, updateSetting);

router.route('/:key')
  .get(getSettingByKey)
  .delete(protect, deleteSetting);

export default router;


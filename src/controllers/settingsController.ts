import { Request, Response } from 'express';
import Setting from '../models/Setting';

// @desc    Get all settings
// @route   GET /api/settings
// @access  Public
export const getSettings = async (_req: Request, res: Response): Promise<void> => {
  try {
    const settings = await Setting.find();
    
    // Convert to key-value object
    const settingsObj: { [key: string]: string } = {};
    settings.forEach(setting => {
      settingsObj[setting.key] = setting.value;
    });
    
    res.json(settingsObj);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get single setting
// @route   GET /api/settings/:key
// @access  Public
export const getSettingByKey = async (req: Request, res: Response): Promise<void> => {
  try {
    const setting = await Setting.findOne({ key: req.params.key });
    
    if (!setting) {
      res.status(404).json({ message: 'Setting not found' });
      return;
    }
    
    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Update or create setting
// @route   PUT /api/settings
// @access  Private/Admin
export const updateSetting = async (req: Request, res: Response): Promise<void> => {
  try {
    const { key, value, description } = req.body;

    const setting = await Setting.findOneAndUpdate(
      { key },
      { key, value, description },
      { new: true, upsert: true }
    );

    res.json(setting);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete setting
// @route   DELETE /api/settings/:key
// @access  Private/Admin
export const deleteSetting = async (req: Request, res: Response): Promise<void> => {
  try {
    const setting = await Setting.findOneAndDelete({ key: req.params.key });

    if (!setting) {
      res.status(404).json({ message: 'Setting not found' });
      return;
    }

    res.json({ message: 'Setting removed' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};


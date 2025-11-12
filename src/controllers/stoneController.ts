import { Request, Response } from 'express';
import Stone from '../models/Stone';

// @desc    Get all stones
// @route   GET /api/stones
// @access  Public
export const getStones = async (_req: Request, res: Response): Promise<void> => {
  try {
    const stones = await Stone.find({ isActive: true }).sort({ name: 1 });
    res.json(stones);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get single stone
// @route   GET /api/stones/:id
// @access  Public
export const getStoneById = async (req: Request, res: Response): Promise<void> => {
  try {
    const stone = await Stone.findById(req.params.id);
    
    if (!stone) {
      res.status(404).json({ message: 'Stone not found' });
      return;
    }
    
    res.json(stone);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Create stone
// @route   POST /api/stones
// @access  Private/Admin
export const createStone = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, description } = req.body;

    const stoneExists = await Stone.findOne({ name });
    
    if (stoneExists) {
      res.status(400).json({ message: 'Stone already exists' });
      return;
    }

    const stone = await Stone.create({
      name,
      description
    });

    res.status(201).json(stone);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Update stone
// @route   PUT /api/stones/:id
// @access  Private/Admin
export const updateStone = async (req: Request, res: Response): Promise<void> => {
  try {
    const stone = await Stone.findById(req.params.id);

    if (!stone) {
      res.status(404).json({ message: 'Stone not found' });
      return;
    }

    const { name, description, isActive } = req.body;

    stone.name = name || stone.name;
    stone.description = description || stone.description;
    stone.isActive = isActive !== undefined ? isActive : stone.isActive;

    const updatedStone = await stone.save();
    res.json(updatedStone);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete stone
// @route   DELETE /api/stones/:id
// @access  Private/Admin
export const deleteStone = async (req: Request, res: Response): Promise<void> => {
  try {
    const stone = await Stone.findById(req.params.id);

    if (!stone) {
      res.status(404).json({ message: 'Stone not found' });
      return;
    }

    await stone.deleteOne();
    res.json({ message: 'Stone removed' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};


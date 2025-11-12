import { Request, Response } from 'express';
import Subcategory from '../models/Subcategory';

// @desc    Get all subcategories
// @route   GET /api/subcategories
// @access  Public
export const getSubcategories = async (req: Request, res: Response): Promise<void> => {
  try {
    const { categoryId } = req.query;
    
    const query: any = { isActive: true };
    if (categoryId) {
      query.category = categoryId;
    }

    const subcategories = await Subcategory.find(query)
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });
    
    res.json(subcategories);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get single subcategory
// @route   GET /api/subcategories/:id
// @access  Public
export const getSubcategoryById = async (req: Request, res: Response): Promise<void> => {
  try {
    const subcategory = await Subcategory.findById(req.params.id)
      .populate('category', 'name slug');
    
    if (!subcategory) {
      res.status(404).json({ message: 'Subcategory not found' });
      return;
    }
    
    res.json(subcategory);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Create subcategory
// @route   POST /api/subcategories
// @access  Private/Admin
export const createSubcategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, category, description } = req.body;

    const subcategoryExists = await Subcategory.findOne({ name, category });
    
    if (subcategoryExists) {
      res.status(400).json({ message: 'Subcategory already exists in this category' });
      return;
    }

    const subcategory = await Subcategory.create({
      name,
      category,
      description
    });

    const populatedSubcategory = await subcategory.populate('category', 'name slug');
    res.status(201).json(populatedSubcategory);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Update subcategory
// @route   PUT /api/subcategories/:id
// @access  Private/Admin
export const updateSubcategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const subcategory = await Subcategory.findById(req.params.id);

    if (!subcategory) {
      res.status(404).json({ message: 'Subcategory not found' });
      return;
    }

    const { name, category, description, isActive } = req.body;

    subcategory.name = name || subcategory.name;
    subcategory.category = category || subcategory.category;
    subcategory.description = description || subcategory.description;
    subcategory.isActive = isActive !== undefined ? isActive : subcategory.isActive;

    const updatedSubcategory = await subcategory.save();
    await updatedSubcategory.populate('category', 'name slug');
    
    res.json(updatedSubcategory);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete subcategory
// @route   DELETE /api/subcategories/:id
// @access  Private/Admin
export const deleteSubcategory = async (req: Request, res: Response): Promise<void> => {
  try {
    const subcategory = await Subcategory.findById(req.params.id);

    if (!subcategory) {
      res.status(404).json({ message: 'Subcategory not found' });
      return;
    }

    await subcategory.deleteOne();
    res.json({ message: 'Subcategory removed' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};


import { Response } from 'express';
import Admin from '../models/Admin';
import { generateToken } from '../middleware/authMiddleware';
import { AuthRequest } from '../types';

// @desc    Register admin (initial setup only)
// @route   POST /api/auth/register
// @access  Public (should be protected in production)
export const register = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { username, email, password } = req.body;

    // Check if admin already exists
    const adminExists = await Admin.findOne({ $or: [{ email }, { username }] });

    if (adminExists) {
      res.status(400).json({ message: 'Admin already exists' });
      return;
    }

    // Create admin
    const admin = await Admin.create({
      username,
      email,
      password,
      role: 'admin'
    });

    if (admin) {
      res.status(201).json({
        _id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
        token: generateToken(String(admin._id))
      });
    } else {
      res.status(400).json({ message: 'Invalid admin data' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Login admin
// @route   POST /api/auth/login
// @access  Public
export const login = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({ message: 'Username/Email and password are required' });
      return;
    }

    // Check for admin by username or email
    const admin = await Admin.findOne({ 
      $or: [{ username }, { email: username }] 
    });

    if (admin && (await admin.comparePassword(password))) {
      res.json({
        _id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
        token: generateToken(String(admin._id))
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get admin profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const admin = await Admin.findById(req.admin?._id).select('-password');
    res.json(admin);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};


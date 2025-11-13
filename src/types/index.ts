import { Request } from 'express';
import { Document } from 'mongoose';

export interface IAdmin extends Document {
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'super_admin';
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface ICategory extends Document {
  name: string;
  slug: string;
  description: string;
  image: string;
  isActive: boolean;
}

export interface ISubcategory extends Document {
  name: string;
  slug: string;
  category: string;
  description: string;
  isActive: boolean;
}

export interface IStone extends Document {
  name: string;
  description: string;
  isActive: boolean;
}

export interface IProduct extends Document {
  title: string;
  slug: string;
  category: string;
  subcategory?: string;
  colors: string[];
  carat: string;
  stones: string[];
  price: number;
  description: string;
  photos: { url: string; publicId: string }[];
  qa?: Array<{ question: string; answer: string }>;
  isActive: boolean;
  isFeatured: boolean;
}

export interface ISetting extends Document {
  key: string;
  value: string;
  description: string;
}

export interface AuthRequest extends Request {
  admin?: IAdmin;
}


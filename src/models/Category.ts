import mongoose, { Schema } from 'mongoose';
import { ICategory } from '../types';

const categorySchema = new Schema<ICategory>({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    required: false, // Auto-generated in pre-save hook
    unique: true,
    lowercase: true
  },
  description: {
    type: String,
    default: ''
  },
  image: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Generate slug before saving
categorySchema.pre('save', function(next) {
  // Always generate slug if name exists and slug is missing or name is modified
  if (this.name) {
    if (!this.slug || this.isModified('name')) {
      (this as any).slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '') + '-' + Date.now();
    }
  }
  next();
});

const Category = mongoose.model<ICategory>('Category', categorySchema);

export default Category;


import mongoose, { Schema } from 'mongoose';
import { ISubcategory } from '../types';

const subcategorySchema = new Schema<ISubcategory>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: false, // Auto-generated in pre-save hook
    lowercase: true
  },
  category: {
    type: Schema.Types.ObjectId as any,
    ref: 'Category',
    required: true
  },
  description: {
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

// Compound unique index
subcategorySchema.index({ name: 1, category: 1 }, { unique: true });

// Generate slug before saving
subcategorySchema.pre('save', function(next) {
  // Always generate slug if name exists and slug is missing or name is modified
  if (this.name) {
    if (!this.slug || this.isModified('name')) {
      (this as any).slug = this.name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '') + '-' + Date.now();
    }
  }
  next();
});

const Subcategory = mongoose.model<ISubcategory>('Subcategory', subcategorySchema);

export default Subcategory;


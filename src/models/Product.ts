import mongoose, { Schema } from 'mongoose';
import { IProduct } from '../types';

const productSchema = new Schema<IProduct>({
  title: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: false, // Auto-generated in pre-save hook
    unique: true,
    lowercase: true
  },
  category: {
    type: Schema.Types.ObjectId as any,
    ref: 'Category',
    required: true
  },
  subcategory: {
    type: Schema.Types.ObjectId as any,
    ref: 'Subcategory',
    default: null
  },
  colors: [{
    type: String,
    enum: ['Yellow', 'Rose', 'White', 'Black']
  }],
  carat: {
    type: String,
    enum: ['10k', '14k', '18k', '22k'],
    required: true
  },
  stones: [{
    type: Schema.Types.ObjectId as any,
    ref: 'Stone'
  }],
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    default: ''
  },
  photos: [{
    url: String,
    publicId: String
  }],
  qa: [{
    question: {
      type: String,
      required: true
    },
    answer: {
      type: String,
      required: true
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  isFeatured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Generate slug before saving
productSchema.pre('save', function(next) {
  // Always generate slug if title exists and slug is missing or title is modified
  if (this.title) {
    if (!this.slug || this.isModified('title')) {
      (this as any).slug = this.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\-]+/g, '') + '-' + Date.now();
    }
  }
  next();
});

const Product = mongoose.model<IProduct>('Product', productSchema);

export default Product;


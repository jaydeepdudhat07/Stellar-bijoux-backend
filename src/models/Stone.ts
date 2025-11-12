import mongoose, { Schema } from 'mongoose';
import { IStone } from '../types';

const stoneSchema = new Schema<IStone>({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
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

const Stone = mongoose.model<IStone>('Stone', stoneSchema);

export default Stone;


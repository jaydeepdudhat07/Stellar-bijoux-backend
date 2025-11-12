import mongoose, { Schema } from 'mongoose';
import { ISetting } from '../types';

const settingSchema = new Schema<ISetting>({
  key: {
    type: String,
    required: true,
    unique: true
  },
  value: {
    type: String,
    required: true
  },
  description: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

const Setting = mongoose.model<ISetting>('Setting', settingSchema);

export default Setting;


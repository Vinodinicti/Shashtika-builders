import mongoose from 'mongoose';

const staffSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    name: {
      type: String,
      required: [true, 'Staff name is required'],
      trim: true
    },
    phone: {
      type: String,
      required: [true, 'WhatsApp phone number is required'],
      trim: true
    },
    order: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Staff', staffSchema);

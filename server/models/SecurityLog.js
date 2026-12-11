import mongoose from 'mongoose';

const SecurityLogSchema = new mongoose.Schema({
  logId:     { type: String, required: true, unique: true },
  timestamp: { type: Date, default: Date.now, index: true },
  user:      { type: String, required: true, maxlength: 120 },
  biometric: { type: String, required: true, maxlength: 200 },
  token:     { type: String, required: true, maxlength: 200 },
  mfaResult: { type: String, required: true, maxlength: 60 },
  device:    { type: String, default: 'Gateway Master Node', maxlength: 100 },
  ipAddress: { type: String, default: '0.0.0.0', maxlength: 45 },
  status:    { type: String, enum: ['Success', 'Failed', 'Warning'], default: 'Success', index: true },
}, {
  timestamps: true,
});

SecurityLogSchema.index({ user: 1, timestamp: -1 });

export default mongoose.models.SecurityLog || mongoose.model('SecurityLog', SecurityLogSchema);

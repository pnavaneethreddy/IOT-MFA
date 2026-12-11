import mongoose from 'mongoose';

const PolicySchema = new mongoose.Schema({
  biometricEnabled: {
    type: Boolean,
    default: true
  },
  cryptoTokenEnabled: {
    type: Boolean,
    default: true
  },
  sessionDuration: {
    type: String,
    default: '30 minutes'
  },
  maxAuthAttempts: {
    type: Number,
    default: 3
  },
  tokenExpiry: {
    type: String,
    default: '5 minutes'
  }
}, {
  timestamps: true
});

export default mongoose.models.Policy || mongoose.model('Policy', PolicySchema);

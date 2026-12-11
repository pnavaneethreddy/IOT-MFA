import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  userId:       { type: String, required: true, unique: true, index: true },
  fullName:     { type: String, required: true, maxlength: 100 },
  username:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  // select: false means passwordHash is NEVER returned in queries unless explicitly requested
  passwordHash: { type: String, required: true, select: false },
  role: {
    type: String,
    enum: ['Administrator', 'Security Auditor', 'Gateway Operator', 'Field Researcher', 'System Viewer'],
    default: 'Gateway Operator',
  },
  mfaStatus: {
    type: String,
    enum: ['Enrolled & Active', 'Pending Enrollment', 'Pending Token', 'Disabled'],
    default: 'Pending Enrollment',
  },
  accountStatus: { type: String, enum: ['Active', 'Suspended', 'Pending'], default: 'Active' },
  biometricHash:      { type: String, default: null, select: false }, // never expose raw hash
  biometricEnrolledAt: { type: Date, default: null },
  totpSecret:   { type: String, default: 'IOT_GATEWAY_SECRET_KEY_2026', select: false },
  avatar:       { type: String, default: 'US', maxlength: 3 },
  lastLogin:    { type: Date, default: null },
  failedLoginCount: { type: Number, default: 0 },
  lockedUntil:  { type: Date, default: null },
}, {
  timestamps: true,
});

// unique:true on username and email already creates indexes automatically

export default mongoose.models.User || mongoose.model('User', UserSchema);

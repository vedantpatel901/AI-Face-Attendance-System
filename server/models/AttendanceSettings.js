import mongoose from 'mongoose';

const AttendanceSettingsSchema = new mongoose.Schema({
  defaultAttendanceTime: {
    type: String,
    default: '09:00', // Default 9 AM in HH:mm format
    required: true
  },
  lateThresholdMinutes: {
    type: Number,
    default: 15, // 15 minutes grace period
    required: true
  },
  enableLateTracking: {
    type: Boolean,
    default: true
  },
  enableAbsenceTracking: {
    type: Boolean,
    default: true
  },
  autoMarkAbsent: {
    type: Boolean,
    default: false
  },
  autoMarkAbsentAfterMinutes: {
    type: Number,
    default: 60 // Mark absent after 60 minutes of attendance time
  },
  workingDays: {
    type: [Number], // 0 = Sunday, 1 = Monday, etc.
    default: [1, 2, 3, 4, 5] // Monday to Friday
  },
  organization: {
    type: String,
    default: 'default'
  }
}, { timestamps: true });

// Ensure only one settings document exists per organization
AttendanceSettingsSchema.index({ organization: 1 }, { unique: true });

export default mongoose.model('AttendanceSettings', AttendanceSettingsSchema);

import express from 'express';
import AttendanceSettings from '../models/AttendanceSettings.js';
import { auth, adminAuth } from '../middleware/auth.js';

const router = express.Router();

// @route   GET api/settings/attendance
// @desc    Get attendance settings
// @access  Private
router.get('/attendance', auth, async (req, res) => {
  try {
    let settings = await AttendanceSettings.findOne({ organization: 'default' });
    
    // Create default settings if none exist
    if (!settings) {
      settings = new AttendanceSettings({ organization: 'default' });
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    console.error('Get attendance settings error:', error.message);
    res.status(500).json({ message: 'Server error fetching attendance settings' });
  }
});

// @route   PUT api/settings/attendance
// @desc    Update attendance settings
// @access  Private (Admin only)
router.put('/attendance', adminAuth, async (req, res) => {
  try {
    const {
      defaultAttendanceTime,
      lateThresholdMinutes,
      enableLateTracking,
      enableAbsenceTracking,
      autoMarkAbsent,
      autoMarkAbsentAfterMinutes,
      workingDays
    } = req.body;
    
    // Validate time format (HH:mm)
    if (defaultAttendanceTime) {
      const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
      if (!timeRegex.test(defaultAttendanceTime)) {
        return res.status(400).json({ 
          message: 'Invalid time format. Use HH:mm format (e.g., 09:00)' 
        });
      }
    }
    
    // Validate working days
    if (workingDays && (!Array.isArray(workingDays) || workingDays.some(day => day < 0 || day > 6))) {
      return res.status(400).json({ 
        message: 'Invalid working days. Must be an array of numbers 0-6' 
      });
    }
    
    let settings = await AttendanceSettings.findOne({ organization: 'default' });
    
    if (!settings) {
      settings = new AttendanceSettings({ organization: 'default' });
    }
    
    // Update fields
    if (defaultAttendanceTime !== undefined) settings.defaultAttendanceTime = defaultAttendanceTime;
    if (lateThresholdMinutes !== undefined) settings.lateThresholdMinutes = lateThresholdMinutes;
    if (enableLateTracking !== undefined) settings.enableLateTracking = enableLateTracking;
    if (enableAbsenceTracking !== undefined) settings.enableAbsenceTracking = enableAbsenceTracking;
    if (autoMarkAbsent !== undefined) settings.autoMarkAbsent = autoMarkAbsent;
    if (autoMarkAbsentAfterMinutes !== undefined) settings.autoMarkAbsentAfterMinutes = autoMarkAbsentAfterMinutes;
    if (workingDays !== undefined) settings.workingDays = workingDays;
    
    await settings.save();
    
    res.json({
      message: 'Attendance settings updated successfully',
      settings
    });
  } catch (error) {
    console.error('Update attendance settings error:', error.message);
    res.status(500).json({ message: 'Server error updating attendance settings' });
  }
});

export default router;

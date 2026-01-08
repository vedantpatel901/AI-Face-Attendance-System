import { useState, useEffect } from 'react'
import { Clock, Save, Settings as SettingsIcon } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

const Settings = () => {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [settings, setSettings] = useState({
    defaultAttendanceTime: '09:00',
    lateThresholdMinutes: 15,
    enableLateTracking: true,
    enableAbsenceTracking: true,
    autoMarkAbsent: false,
    autoMarkAbsentAfterMinutes: 60,
    workingDays: [1, 2, 3, 4, 5]
  })

  const weekDays = [
    { value: 0, label: 'Sunday' },
    { value: 1, label: 'Monday' },
    { value: 2, label: 'Tuesday' },
    { value: 3, label: 'Wednesday' },
    { value: 4, label: 'Thursday' },
    { value: 5, label: 'Friday' },
    { value: 6, label: 'Saturday' }
  ]

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    setLoading(true)
    try {
      const response = await axios.get('/api/settings/attendance')
      setSettings(response.data)
    } catch (error) {
      console.error('Error fetching settings:', error)
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    
    try {
      await axios.put('/api/settings/attendance', settings)
      toast.success('Attendance settings updated successfully')
    } catch (error) {
      console.error('Error updating settings:', error)
      toast.error(error.response?.data?.message || 'Failed to update settings')
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const toggleWorkingDay = (day) => {
    setSettings(prev => {
      const workingDays = prev.workingDays.includes(day)
        ? prev.workingDays.filter(d => d !== day)
        : [...prev.workingDays, day].sort((a, b) => a - b)
      
      return { ...prev, workingDays }
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 rounded-lg">
            <SettingsIcon className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Attendance Settings</h1>
            <p className="mt-1 text-gray-600">
              Configure default attendance time and tracking preferences
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Attendance Time Configuration */}
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Default Attendance Time</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="defaultAttendanceTime" className="block text-sm font-medium text-gray-700 mb-2">
                Default Check-in Time
              </label>
              <input
                type="time"
                id="defaultAttendanceTime"
                value={settings.defaultAttendanceTime}
                onChange={(e) => handleChange('defaultAttendanceTime', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Set the default time when attendance is expected
              </p>
            </div>

            <div>
              <label htmlFor="lateThresholdMinutes" className="block text-sm font-medium text-gray-700 mb-2">
                Late Threshold (Minutes)
              </label>
              <input
                type="number"
                id="lateThresholdMinutes"
                min="0"
                max="120"
                value={settings.lateThresholdMinutes}
                onChange={(e) => handleChange('lateThresholdMinutes', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <p className="mt-1 text-sm text-gray-500">
                Grace period before marking as late (e.g., 15 minutes)
              </p>
            </div>
          </div>
        </Card>

        {/* Tracking Options */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Tracking Options</h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="enableLateTracking" className="text-sm font-medium text-gray-700">
                  Enable Late Tracking
                </label>
                <p className="text-sm text-gray-500">
                  Track and flag late arrivals
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="enableLateTracking"
                  checked={settings.enableLateTracking}
                  onChange={(e) => handleChange('enableLateTracking', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="enableAbsenceTracking" className="text-sm font-medium text-gray-700">
                  Enable Absence Tracking
                </label>
                <p className="text-sm text-gray-500">
                  Track and report absences
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="enableAbsenceTracking"
                  checked={settings.enableAbsenceTracking}
                  onChange={(e) => handleChange('enableAbsenceTracking', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label htmlFor="autoMarkAbsent" className="text-sm font-medium text-gray-700">
                  Auto Mark Absent
                </label>
                <p className="text-sm text-gray-500">
                  Automatically mark users as absent after threshold
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  id="autoMarkAbsent"
                  checked={settings.autoMarkAbsent}
                  onChange={(e) => handleChange('autoMarkAbsent', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {settings.autoMarkAbsent && (
              <div>
                <label htmlFor="autoMarkAbsentAfterMinutes" className="block text-sm font-medium text-gray-700 mb-2">
                  Auto Mark Absent After (Minutes)
                </label>
                <input
                  type="number"
                  id="autoMarkAbsentAfterMinutes"
                  min="15"
                  max="480"
                  value={settings.autoMarkAbsentAfterMinutes}
                  onChange={(e) => handleChange('autoMarkAbsentAfterMinutes', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="mt-1 text-sm text-gray-500">
                  Mark as absent after this many minutes past attendance time
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Working Days */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Working Days</h2>
          <p className="text-sm text-gray-600 mb-4">
            Select the days when attendance is tracked
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {weekDays.map((day) => (
              <button
                key={day.value}
                type="button"
                onClick={() => toggleWorkingDay(day.value)}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  settings.workingDays.includes(day.value)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {day.label}
              </button>
            ))}
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button
            type="submit"
            disabled={saving}
            className="px-6"
          >
            <Save className="w-4 h-4 mr-2" />
            {saving ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </form>
    </div>
  )
}

export default Settings

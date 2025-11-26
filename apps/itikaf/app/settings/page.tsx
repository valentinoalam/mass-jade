"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useSettings } from "@/contexts/settings-context"

export default function SettingsPage() {
  const { settings, isLoading, error: contextError, updateSettings } = useSettings()
  const [formData, setFormData] = useState({
    localQuota: settings.localQuota || 0,
    freeQuota: settings.freeQuota || 0,
    womanRatio: settings.womanRatio || "",
    registrationOpenDate: settings.registrationOpenDate || "",
    registrationClosedDate: settings.registrationClosedDate || "",
    itikafStartDate: settings.itikafStartDate || "",
    attendanceOpenTime: settings.attendanceOpenTime || "",
    attendanceCloseTime: settings.attendanceCloseTime || "",
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const router = useRouter()

  // Update form data when settings are loaded
  useEffect(() => {
    if (!isLoading && settings) {
      setFormData({
        localQuota: settings.localQuota || 0,
        freeQuota: settings.freeQuota || 0,
        womanRatio: settings.womanRatio || "",
        registrationOpenDate: settings.registrationOpenDate ? new Date(settings.registrationOpenDate).toISOString().slice(0, 16) : "",
        registrationClosedDate: settings.registrationClosedDate ? new Date(settings.registrationClosedDate).toISOString().slice(0, 16) : "",
        itikafStartDate: settings.itikafStartDate || "",
        attendanceOpenTime: settings.attendanceOpenTime || "",
        attendanceCloseTime: settings.attendanceCloseTime || "",
      });
    }
  }, [settings, isLoading]);
  

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setError("")
    setSuccess("")

    try {
      await updateSettings(formData)
      setSuccess("Settings updated successfully")
      router.refresh()
    } catch (error) {
      if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setSaving(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8 max-w-md">
      <h1 className="text-2xl font-bold mb-6">Itikaf Settings</h1>

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-md">
        {/* Registration Period Settings */}
        <div className="space-y-6 border-b border-gray-200 pb-6">
          <h2 className="text-lg font-medium text-gray-900">Registration Period</h2>
          
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label htmlFor="registrationOpenDate" className="block text-sm font-medium text-gray-700 mb-1">
                Registration Open Date & Time
              </label>
              <input
                type="datetime-local"
                id="registrationOpenDate"
                name="registrationOpenDate"
                value={formData.registrationOpenDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="mt-1 text-sm text-gray-500">When registration will be open for participants</p>
            </div>
            
            <div>
              <label htmlFor="registrationClosedDate" className="block text-sm font-medium text-gray-700 mb-1">
                Registration Close Date & Time
              </label>
              <input
                type="datetime-local"
                id="registrationClosedDate"
                name="registrationClosedDate"
                value={formData.registrationClosedDate}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <p className="mt-1 text-sm text-gray-500">When registration will be closed for participants</p>
            </div>
          </div>
        </div>
        {/* Quota Settings */}
        <div className="space-y-6 border-b border-gray-200 pb-6">
          <h2 className="text-lg font-medium text-gray-900">Quota Settings</h2>
          
          <div>
            <label htmlFor="localQuota" className="block text-sm font-medium text-gray-700 mb-1">
              Local Participant Quota
            </label>
            <input
              type="number"
              id="localQuota"
              name="localQuota"
              value={formData.localQuota}
              onChange={handleChange}
              min="0"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="mt-1 text-sm text-gray-500">Maximum number of local participants allowed</p>
          </div>

          <div>
            <label htmlFor="freeQuota" className="block text-sm font-medium text-gray-700 mb-1">
              Free Quota
            </label>
            <input
              type="number"
              id="freeQuota"
              name="freeQuota"
              value={formData.freeQuota}
              onChange={handleChange}
              min="0"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="mt-1 text-sm text-gray-500">Number of spots reserved for special participants</p>
          </div>

          <div>
            <label htmlFor="womanRatio" className="block text-sm font-medium text-gray-700 mb-1">
              Women Ratio
            </label>
            <select
              id="womanRatio"
              name="womanRatio"
              value={formData.womanRatio}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="">Select Ratio</option>
              {["10%", "20%", "30%", "40%", "50%"].map((ratio) => (
                <option key={ratio} value={ratio}>
                  {ratio} Women
                </option>
              ))}
            </select>
            <p className="mt-1 text-sm text-gray-500">Percentage of slots allocated for women participants</p>
          </div>

        </div>
        {/* Date and Time Settings */}
        <div className="space-y-6 pt-2">
          <h2 className="text-lg font-medium text-gray-900">Schedule Settings</h2>
          <div>
            <label htmlFor="itikafStartDate" className="block text-sm font-medium text-gray-700 mb-1">
              Start Date of Itikaf
            </label>
            <input
              type="date"
              id="itikafStartDate"
              name="itikafStartDate"
              value={formData.itikafStartDate}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="mt-1 text-sm text-gray-500">The first day of the itikaf event</p>
          </div>

          <div>
            <label htmlFor="attendanceOpenTime" className="block text-sm font-medium text-gray-700 mb-1">
              Attendance Opening Time
            </label>
            <input
              type="time"
              id="attendanceOpenTime"
              name="attendanceOpenTime"
              value={formData.attendanceOpenTime}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="mt-1 text-sm text-gray-500">Time when daily attendance opens</p>
          </div>

          <div>
            <label htmlFor="attendanceCloseTime" className="block text-sm font-medium text-gray-700 mb-1">
              Attendance Closing Time
            </label>
            <input
              type="time"
              id="attendanceCloseTime"
              name="attendanceCloseTime"
              value={formData.attendanceCloseTime}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
            <p className="mt-1 text-sm text-gray-500">Time when attendance is closed</p>
          </div>
        </div>

        {(error || contextError) && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <p className="text-red-700">{error || contextError}</p>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border-l-4 border-green-400 p-4">
            <p className="text-green-700">{success}</p>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  )
}


"use client"

import { useState, useEffect } from "react"
import { useSettings } from "@/contexts/settings-context"

export function useAttendanceWindow() {
  const { settings, isLoading } = useSettings()
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isChecking, setIsChecking] = useState<boolean>(true)
  const [timeUntilOpen, setTimeUntilOpen] = useState<number | null>(null)
  const [timeUntilClose, setTimeUntilClose] = useState<number | null>(null)
  // const handleAttendance = () => {
  //   const now = new Date();
  //   const [openHour, openMinute] = config.openingTime.split(":").map(Number);
  //   const [closeHour, closeMinute] = config.closingTime.split(":").map(Number);
    
  //   const openTime = new Date(now).setHours(openHour, openMinute);
  //   const closeTime = new Date(now).setHours(closeHour, closeMinute);
    
  //   if (now.getTime() < openTime) {
  //     setError("Attendance has not opened yet");
  //     return;
  //   }
    
  //   if (now.getTime() > closeTime) {
  //     setError("Attendance is closed for today");
  //     return;
  //   }

  //   setHasAttendedToday(true);
  //   toast.success("Attendance recorded successfully!");
  //   setError("");
  // };
  useEffect(() => {
    if (!isLoading && settings.attendanceOpenTime && settings.attendanceCloseTime) {
      const checkAttendanceWindow = () => {
        setIsChecking(true)

        try {
          const now = new Date()
          const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`

          // Check if current time is between open and close times
          const isCurrentlyOpen =
            currentTime >= settings.attendanceOpenTime && currentTime <= settings.attendanceCloseTime
          setIsOpen(isCurrentlyOpen)

          // Calculate time until open/close
          const [openHours, openMinutes] = settings.attendanceOpenTime.split(":").map(Number)
          const [closeHours, closeMinutes] = settings.attendanceCloseTime.split(":").map(Number)

          const openDate = new Date(now)
          openDate.setHours(openHours, openMinutes, 0, 0)

          const closeDate = new Date(now)
          closeDate.setHours(closeHours, closeMinutes, 0, 0)

          // If open time is in the past today, set it to tomorrow
          if (now > openDate) {
            openDate.setDate(openDate.getDate() + 1)
          }

          // If close time is in the past today, set it to tomorrow
          if (now > closeDate) {
            closeDate.setDate(closeDate.getDate() + 1)
          }

          setTimeUntilOpen(Math.floor((openDate.getTime() - now.getTime()) / 1000))
          setTimeUntilClose(Math.floor((closeDate.getTime() - now.getTime()) / 1000))
        } catch (error) {
          console.error("Error checking attendance window:", error)
          setIsOpen(false)
        } finally {
          setIsChecking(false)
        }
      }

      // Check immediately
      checkAttendanceWindow()

      // Then check every minute
      const intervalId = setInterval(checkAttendanceWindow, 60000)

      return () => clearInterval(intervalId)
    }
  }, [isLoading, settings.attendanceOpenTime, settings.attendanceCloseTime])

  return {
    isOpen,
    isLoading: isLoading || isChecking,
    timeUntilOpen,
    timeUntilClose,
  }
}


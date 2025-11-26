'use client';

import { useState, useEffect } from 'react';
import { Settings, useSettings } from '@/contexts/settings-context';

// Validate event dates once per request
const getEventDates = (async (settings: Settings) => {
  if (!settings.itikafStartDate) return null;

  const startDate = new Date(settings.itikafStartDate);
  const endDate = new Date(startDate);
  endDate.setDate(startDate.getDate() + 10); // 10-day event

  return { startDate, endDate };
});

// Time comparison helper
const timeToMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

export async function isWithinEventDates(settings: Settings) {
  const dates = await getEventDates(settings);
  if (!dates) return false;

  const now = new Date();
  return now >= dates.startDate && now <= dates.endDate;
}

export const isWithinRegistrationOpenDates = async (settings: Settings) => {

  const startDate = new Date(settings.registrationOpenDate);
  const endDate = new Date(settings.registrationClosedDate);
  const now = new Date();

  return now >= startDate && now <= endDate;
};

export async function isAttendanceAllowed(settings: Settings) {
  if (!settings?.attendanceOpenTime || !settings?.attendanceCloseTime) return false;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const open = timeToMinutes(settings.attendanceOpenTime);
  const close = timeToMinutes(settings.attendanceCloseTime);

  return currentMinutes >= open && currentMinutes <= close;
}

export async function getItikafNight(settings: Settings) {
  const dates = await getEventDates(settings);
  if (!dates?.startDate) return 0;

  const now = new Date();
  if (now < dates.startDate) return 0;

  const diffTime = now.getTime() - dates.startDate.getTime();
  return Math.floor(diffTime / (1000 * 3600 * 24)) + 1;
}

export function useItikafStatus() {
  const settings = useSettings();
  const [status, setStatus] = useState<{
    isEventActive: boolean | null;
    isAttendanceOpen: boolean | null;
    isInOpenRegistrationDate: boolean | null,
    currentNight: number;
    loading: boolean;
    error: Error | null;
  }>({
    isEventActive: null,
    isAttendanceOpen: null,
    isInOpenRegistrationDate: null,
    currentNight: 0,
    loading: true,
    error: null
  });

  useEffect(() => {
    const data = settings?.settings;
    const fetchStatus = async () => {
      try {
        if(data) {
          const isEventActive = await isWithinEventDates(data);
          const isAttendanceOpen = await isAttendanceAllowed(data);
          const isInOpenRegistrationDate = await isWithinRegistrationOpenDates(data)
          const currentNight = await getItikafNight(data);
          setStatus({
            isEventActive,
            isAttendanceOpen,
            isInOpenRegistrationDate,
            currentNight,
            loading: false,
            error: null
          });
        }
      } catch (error) {
        setStatus(prev => ({
          ...prev,
          loading: false,
          error: error instanceof Error ? error : new Error('Failed to fetch status')
        }));
      }
    };

    fetchStatus();
  }, [settings?.settings]);

  return status;
}
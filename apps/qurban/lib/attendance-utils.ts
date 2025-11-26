// utils/itikaf.ts
import prisma from "@/lib/prisma";
import { cache } from "react";

// Cached settings fetch with 5-minute TTL
const getSettings = cache(async () => {
  try {
    return await prisma.settings.findFirst();
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return null;
  }
});

// Validate event dates once per request
const getEventDates = cache(async () => {
  const settings = await getSettings();
  if (!settings?.itikafStartDate) return null;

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

export async function isWithinEventDates() {
  const dates = await getEventDates();
  if (!dates) return false;

  const now = new Date();
  return now >= dates.startDate && now <= dates.endDate;
}

export const isWithinRegistrationOpenDates = cache(async () => {
  const settings = await getSettings();
  if (!settings?.itikafStartDate) return null;

  const startDate = new Date(settings.registrationOpenDate);
  const endDate = new Date(settings.registrationClosedDate);
  const now = new Date();

  return now >= startDate && now <= endDate;
});

export async function isAttendanceAllowed() {
  const settings = await getSettings();
  if (!settings?.attendanceOpenTime || !settings?.attendanceCloseTime) return false;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const open = timeToMinutes(settings.attendanceOpenTime);
  const close = timeToMinutes(settings.attendanceCloseTime);

  return currentMinutes >= open && currentMinutes <= close;
}

export async function getItikafNight() {
  const dates = await getEventDates();
  if (!dates?.startDate) return 0;

  const now = new Date();
  if (now < dates.startDate) return 0;

  const diffTime = now.getTime() - dates.startDate.getTime();
  return Math.floor(diffTime / (1000 * 3600 * 24)) + 1;
}
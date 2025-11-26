"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { useAttendanceWindow } from "@/hooks/use-attendance-window"
import { useSession } from "next-auth/react"
import { useToast } from "@/hooks/use-toast"
// import { Button } from "../ui/button"
// import { Loader2, Check, X } from "lucide-react"
import { useItikafStatus } from "@/hooks/use-itikaf-status"
import NeoBrutalismButton from "../ui/buttons/neoButton"
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle, 
  AlertDialogTrigger 
} from '@repo/ui/components/ui/alert-dialog';

export default function AttendanceModal({onSuccess}: {onSuccess: (isPresent: boolean, date: string)=>void}) {
  const searchParams = useSearchParams()
  const [name, setName] = useState(searchParams.get("name") || "")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  const { toast } = useToast()
  const { currentNight, isAttendanceOpen, loading } = useItikafStatus();
  const { isOpen, timeUntilOpen, timeUntilClose } = useAttendanceWindow()
  const { data: session, status } = useSession();

  useEffect(() => {
    if (session?.user?.name) {
      setName(session.user.name);
    }
  }, [session]);

  async function handleAttendance(present: boolean) {
    if (!session?.user) return

    if (!isOpen) {
      toast({
        title: "Error",
        description: "Absensi belum dibuka",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "/api"}/itikaf/attendance/${encodeURIComponent(name)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ check: present }),
      })

      const data = await response.json()

      if (response.ok) {
        toast({
          title: present ? "Kehadiran Tercatat" : "Ketidakhadiran Tercatat",
          description: present
            ? "Syukran, selamat beritikaf dengan tenang. Sahur disediakan pada pukul 03:30"
            : "Terima kasih atas konfirmasi Anda.",
          variant:"default",
        })
        onSuccess(present, data.date)
        setDialogOpen(false)
      } else {
        toast({
          title: "Error",
          description: data.message || data.error || "Failed to update attendance",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error submitting attendance:", error)
      toast({
        title: "Error",
        description: "Gagal mencatat kehadiran. Silakan coba lagi.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }
  
  // Format time remaining
  function formatTimeRemaining(seconds: number | null) {
    if (seconds === null) return ""

    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)

    return `${hours}h ${minutes}m`
  }
  
  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 max-w-md">
      <h1 className="text-2xl font-bold mb-6">Mark Attendance</h1>
      
      {/* Attendance status banner */}
      <div className={`mb-4 p-4 rounded-md ${isOpen ? "bg-green-50" : "bg-yellow-50"}`}>
        <div className="flex">
          <div className="shrink-0">
            <div className={`h-5 w-5 rounded-full ${isOpen ? "bg-green-400" : "bg-yellow-400"}`}></div>
          </div>
          <div className="ml-3">
            <h3 className={`text-sm font-medium ${isOpen ? "text-green-800" : "text-yellow-800"}`}>
              {isOpen ? "Attendance is open" : "Attendance is closed"}
            </h3>
            <div className={`mt-2 text-sm ${isOpen ? "text-green-700" : "text-yellow-700"}`}>
              {isOpen ? (
                <p>Closes in {formatTimeRemaining(timeUntilClose)}</p>
              ) : (
                <p>Opens in {formatTimeRemaining(timeUntilOpen)}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Itikaf day info */}
      <div className="mb-6 p-4 bg-blue-50 rounded-md">
        <p className="text-blue-800">
          <span className="font-semibold">Current Itikaf Night:</span> Night {currentNight}
        </p>
      </div>

      {isAttendanceOpen && (
        <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <AlertDialogTrigger asChild>
            <NeoBrutalismButton className="w-full" disabled={!isOpen}>
              Mark Attendance
            </NeoBrutalismButton>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Konfirmasi Kehadiran</AlertDialogTitle>
              <AlertDialogDescription>
                Apakah anda berencana ikut sahur di masjid malam ini?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel 
                disabled={isSubmitting}
                onClick={() => handleAttendance(false)}
              >
                Tidak
              </AlertDialogCancel>
              <AlertDialogAction 
                disabled={isSubmitting}
                onClick={() => handleAttendance(true)}
              >
                Ikut
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}

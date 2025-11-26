"use client"
import { useCallback, useEffect, useRef, useState } from "react"
import { useSession, signOut } from "next-auth/react"
import { Button } from "@repo/ui/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@repo/ui/components/ui/card"
import { Avatar, AvatarFallback } from "@repo/ui/components/ui/avatar"
import { Calendar, Loader2, LogOut, UserX } from "lucide-react"
import { useRouter } from "next/navigation"
import dayjs from "dayjs"
import { format } from "date-fns";
import { QRCodeSVG } from "qrcode.react";
import { toast as sonToast } from "sonner";
import { redirect } from 'next/navigation';
import AttendanceModal from "./absensi-modal"
import { useItikafStatus } from '@/hooks/use-itikaf-status';
import { Badge } from "../ui/badge"
import { useToast } from "@/hooks/use-toast"
interface AttendanceRecord {
  [key: string]: string; // Allow dynamic keys like "Malam ke 1", "Malam ke 2", etc.
}
interface AttendanceData {
  name: string;
  records: AttendanceRecord[];
}
export function UserProfile() {
  const router = useRouter()
  const { toast } = useToast()
  const { data: session, status } = useSession()

  const { isEventActive, isAttendanceOpen, currentNight, loading, error } = useItikafStatus();
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false)
  const hasFetched = useRef(false);
  useEffect(() => {
    if (session?.user?.name) {
      setName(session.user.name);
    }
  }, [session?.user?.name]);

  // Define submitAttendance FIRST, and memoize it
  const submitAttendance = useCallback(async (isAttending: boolean) => {
    if (!session?.user) return;

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/itikaf/absensi/${session.user.name}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ check: isAttending }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("today", dayjs(data.date).toString());
        toast({
          title: isAttending ? "Syukran!" : "Toyib",
          description: isAttending ? "Selamat mencari malam lailatul Qadar." : "Syukran atas konfirmasinya.",
          variant: isAttending ? "default" : "destructive",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Error",
        description: "Failed to submit attendance. Please try again.",
        variant: "destructive",
      });
    }
  }, [session?.user, toast]); // Include all dependencies used inside

  const checkAttendance = useCallback(() => {
    toast({
      title: "Konfirmasi Kehadiran",
      description: `Ikut Itikaf sampai saur? Konfirmasi keikutsertaan malam ini ${dayjs().format("DD MMM YYYY")}.`,
      action: (
        <div className="flex gap-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => submitAttendance(true)}
          >
            YA, ikut!
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => submitAttendance(false)}
          >
            Tidak
          </Button>
        </div>
      ),
    });
  }, [submitAttendance, toast]);

  const fetchAttendance = useCallback(async () => {
    if(!session?.user.name) return
    setIsLoading(true);
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "/api"}/itikaf/attendance/history/${encodeURIComponent(session.user.name)}`);
      
      if (response.ok) {
        const rawData = await response.json();
        const attendanceData: AttendanceData = {
          name: rawData["Nama Lengkap"],
          records: Object.entries(rawData)
            .filter(([key]) => key.startsWith("Malam ke")) // Only keep "Malam ke" entries
            .map(([key, value]) => ({
              night: key,
              status: value as string,
            })),
        };
        setAttendanceRecords(attendanceData.records);
      }
    } catch (error) {
      console.error("Error fetching attendance:", error);
    } finally {
      setIsLoading(false);
    }
  }, [session?.user.name]); // Dependency array

  function onSuccessAttendanceConfirmation(isPresent:boolean, date:string) {
    // Add new attendance record
    setAttendanceRecords((prev) => [
      {
        date: date,
        status: isPresent ? "present" : "absent",
      },
      ...prev,
    ])
    // Refresh the page after 2 seconds
    setTimeout(() => {
      // router.refresh()  close modal
    }, 2000)
  }


  const hasSubmittedToday = attendanceRecords.length === currentNight - 1//attendanceRecords.some((record) => dayjs(record.date).format("YYYY-MM-DD") === today)

  async function handleResign() {
    if (!session?.user) return
    setIsLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/itikaf/participants/delete/${session.user.id}`,
        {
          method: 'DELETE',  // Explicit method
          cache: 'no-store',
          headers: {
            'Content-Type': 'application/json',
            // Add authorization if needed
            // 'Authorization': `Bearer ${session.accessToken}`
          }
        }
      );
    
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          `Server error: ${response.status} - ${errorData.message || 'Unknown error'}`
        );
      }
      sonToast.success('Partisipasi berhasil dibatalkan.');
      await signOut({ redirect: false, callbackUrl: '/login' });
      router.push('/login');
    } catch (error) {
      console.error('Deletion error:', error);
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Terjadi kesalahan tidak terduga';
      
      sonToast.error(
        `Gagal membatalkan partisipasi. (${errorMessage}) Silahkan hubungi panitia.`
      );
    } finally {
      setIsLoading(false);
    }
  }
  
  useEffect(() => {
    if (session?.user.name && !hasFetched.current) {
      fetchAttendance();
      console.log(session?.user.name)
      hasFetched.current = true;
    }
  }, [fetchAttendance, session?.user.name]);
  
  useEffect(() => {
    if (session?.user.id && isAttendanceOpen && !hasSubmittedToday) {
      checkAttendance();
    }
  }, [session?.user.id, isAttendanceOpen, hasSubmittedToday, checkAttendance]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex justify-center items-center p-4">
        <div className="text-center">Loading...<Loader2 className="h-6 w-6 animate-spin text-primary" /></div>
      </div>
    )
  }

  if (!session?.user) {
    return redirect('/itikaf/auth');
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  // Get initials for avatar
  const initials =
    session.user.name
      ?.split(" ")
      .map((part: string[]) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2) || "U";

  return (
<div className="container py-12 space-y-8">
  {/* Profile Section */}
  <Card className="max-w-3xl mx-auto">
    <CardHeader className="flex flex-row items-center gap-4 border-b">
      <Avatar className="h-12 w-12 border-2 border-primary">
        <AvatarFallback className="bg-primary-foreground text-primary">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div>
        <CardTitle>{name}</CardTitle>
        <CardDescription>
          Peserta {session.user.sex === "Laki-Laki" ? "Ikhwan" : "Akhwat"}
        </CardDescription>
      </div>
    </CardHeader>

    <CardContent className="pt-6 space-y-4">
      <div className="text-center space-y-2">
        <p className="text-muted-foreground">
          {format(new Date(), "EEEE, MMMM d, yyyy")}
        </p>
        <p className="text-sm text-muted-foreground">
          Terima kasih telah berpartisipasi dalam kegiatan itikaf Ramadhan 1445 H.
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
        <Button 
          variant="outline" 
          className="w-full sm:w-auto"
          onClick={() => signOut({ callbackUrl: "/" })}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
        
        <Button
          variant="destructive"
          className="w-full sm:w-auto"
          onClick={handleResign}
          disabled={isLoading}
        >
          <UserX className="mr-2 h-4 w-4" />
          Tidak jadi mengikuti Itikaf
        </Button>
      </div>
    </CardContent>
  </Card>

  {/* Attendance Sections Grid */}
  <div className="grid gap-8 md:grid-cols-2 max-w-3xl mx-auto">
    {/* Attendance Confirmation */}
    <Card>
      <CardHeader className="border-b">
        <CardTitle className="flex items-center">
          <Calendar className="h-5 w-5 mr-2" />
          Konfirmasi Kehadiran Hari Ini
        </CardTitle>
        <CardDescription>
          Apakah Anda hadir dalam kegiatan itiqaf hari ini?
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-6 space-y-6">
        {isEventActive ? (
          hasSubmittedToday ? (
            <div className="space-y-4">
              <div className="bg-green-50 text-green-700 p-3 rounded-md text-center">
                Kehadiran tercatat hari ini
              </div>
              <div className="flex justify-center">
                <QRCodeSVG
                  value={name}
                  size={200}
                  level="H"
                  includeMargin
                />
              </div>
            </div>
          ) : (
            <AttendanceModal onSuccess={onSuccessAttendanceConfirmation} />
          )
        ) : (
          <div className="bg-yellow-50 text-yellow-700 p-3 rounded-md text-center">
            Event sudah tidak aktif
          </div>
        )}
      </CardContent>
    </Card>

    {/* Attendance History */}
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Riwayat Kehadiran</CardTitle>
        <CardDescription>Catatan kehadiran Anda dalam kegiatan itikaf</CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        {attendanceRecords.length > 0 ? (
          <div className="space-y-0">
            {attendanceRecords.map((record, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between px-4 py-2 rounded-lg  border-b-1 border-accent-foreground/30 border-dashed bg-muted"
              >
                <p className="font-medium">{record.night}</p>
                <Badge 
                  variant={record.status === "✔️" ? "default" : "secondary"} 
                  className="ml-2"
                >
                  {record.status}
                </Badge>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-8 text-muted-foreground">
            Belum ada catatan kehadiran
          </p>
        )}
      </CardContent>
    </Card>

  </div>
</div>
  )
}


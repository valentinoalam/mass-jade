
import { useState } from "react";
import { Button } from "@repo/ui/components/ui/button";
import { Input } from "@repo/ui/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@repo/ui/components/ui/radio-group";
import { Label } from "@repo/ui/components/ui/label";
import { Loader2, Check, X } from "lucide-react";
import { toast } from "sonner";
import { useAttendanceWindow } from "@/hooks/use-attendance-window";

interface AttendanceFormProps {
  onSuccess: (isPresent: boolean, date: string, name: string) => void;
}

const AttendanceForm = ({ onSuccess }: AttendanceFormProps) => {
  const [name, setName] = useState("");
  const [isPresent, setIsPresent] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In a real app, this would come from the server
  const { isOpen, timeUntilOpen, timeUntilClose } = useAttendanceWindow();
  const currentNight = 3; // Mocked value - in a real app would come from the server

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!isOpen) {
      toast.error("Attendance window is currently closed");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, this would be an API call
      const currentDate = new Date().toISOString().split('T')[0];
      
      toast.success(isPresent ? "Attendance recorded successfully" : "Absence recorded successfully");
      onSuccess(isPresent, currentDate, name);
      
    } catch (error) {
      console.error("Error submitting attendance:", error);
      toast.error("Failed to record attendance. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatTimeRemaining = (seconds: number): string => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Attendance status banner */}
      <div className={`p-4 rounded-md ${isOpen ? "bg-green-50" : "bg-yellow-50"}`}>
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
                <p>Closes in {timeUntilClose && formatTimeRemaining(timeUntilClose)}</p>
              ) : (
                <p>Opens in {timeUntilOpen && formatTimeRemaining(timeUntilOpen)}</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Itikaf day info */}
      <div className="p-4 bg-blue-50 rounded-md">
        <p className="text-blue-800">
          <span className="font-semibold">Current Itikaf Night:</span> Night {currentNight}
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Participant Name</Label>
          <Input 
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div>
          <Label>Attendance Status</Label>
          <RadioGroup defaultValue="present" className="flex space-x-4 mt-2">
            <div className="flex items-center space-x-2">
              <RadioGroupItem 
                value="present" 
                id="present" 
                checked={isPresent}
                onClick={() => setIsPresent(true)}
              />
              <Label htmlFor="present">Present</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem 
                value="absent" 
                id="absent" 
                checked={!isPresent}
                onClick={() => setIsPresent(false)}
              />
              <Label htmlFor="absent">Absent</Label>
            </div>
          </RadioGroup>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <Button 
            type="button"
            onClick={() => {
              setIsPresent(true);
              if (document.forms[0]) document.forms[0].requestSubmit();
            }}
            disabled={isSubmitting || !isOpen}
            className="w-full"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Check className="mr-2 h-4 w-4" />
                Present
              </>
            )}
          </Button>
          
          <Button 
            type="button"
            variant="outline"
            onClick={() => {
              setIsPresent(false);
              if (document.forms[0]) document.forms[0].requestSubmit();
            }}
            disabled={isSubmitting || !isOpen}
            className="w-full"
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <X className="mr-2 h-4 w-4" />
                Absent
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default AttendanceForm;

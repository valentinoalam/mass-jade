import React from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@repo/ui/components/ui/card";
import { Button } from "@repo/ui/components/ui/button";
import { Badge } from "@repo/ui/components/ui/badge";

import { CheckCircle, XCircle, UserCheck, UserX } from "lucide-react";
import { Participant } from "@/types/participant";
import { useParticipants } from "@/contexts/participants-context";

interface ParticipantCardProps {
  participant: Participant;
}

const formatField = (key: string, value: string): string => {
    if (key === "tanggal-lahir") {
      try {
        const date = new Date(value);
        return date.toLocaleDateString();
      } catch (e) {
        console.error(e);
      }
    }
    return String(value);
  };

const ParticipantCard: React.FC<ParticipantCardProps> = ({ participant }) => {
  const { filterState, toggleAttendance } = useParticipants();
  const { visibleFields } = filterState;

  const handleAttendanceClick = async () => {
    if (participant.id) {
      await toggleAttendance(participant.name);
    }
  };

  return (
    <Card className="h-full overflow-hidden animate-scale-in hover:shadow-lg transition-all-300">
      <CardHeader className="relative pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl font-medium truncate">{participant.name}</CardTitle>
          {participant.isPresent !== undefined && (
            <Badge 
              variant={participant.isPresent ? "default" : "outline"}
              className={`transition-all-200 ${
                participant.isPresent 
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100" 
                  : "bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300"
              }`}
            >
              {participant.isPresent ? (
                <><CheckCircle className="w-3.5 h-3.5 mr-1" /> Present</>
              ) : (
                <><XCircle className="w-3.5 h-3.5 mr-1" /> Absent</>
              )}
            </Badge>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2 mt-2">
          <Badge variant="secondary" className="text-xs">
            {participant.sex}
          </Badge>
          {participant.bersama && (
            <Badge variant="secondary" className="text-xs">
              Bersama: {participant.bersama}
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="text-sm space-y-2">
          {Object.entries(participant)
            .filter(
              ([key]) => 
                visibleFields.includes(key as keyof Participant) && 
                key !== "name" && 
                key !== "sex" && 
                key !== "bersama" &&
                key !== "isPresent" &&
                key !== "keluarga" &&
                key !== "id"
            )
            .map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-muted-foreground capitalize">
                  {key.replace(/-/g, " ").replace(/_/g, " ")}:
                </span>
                <span className="font-medium">{formatField(key, value)}</span>
              </div>
            ))}
        </div>
        
        {participant.keluarga && participant.keluarga.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium mb-2">Family Members:</h4>
            <ul className="text-sm space-y-1">
              {participant.keluarga.map((member) => (
                <li key={member.id || member.nama} className="flex justify-between">
                  <span>{member.nama}</span>
                  <span className="text-muted-foreground">{member.keterangan}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-2">
        <Button 
          variant={participant.isPresent ? "outline" : "default"}
          size="sm" 
          className="w-full transition-all-200"
          onClick={handleAttendanceClick}
        >
          {participant.isPresent ? (
            <><UserX className="w-4 h-4 mr-2" /> Mark as Absent</>
          ) : (
            <><UserCheck className="w-4 h-4 mr-2" /> Mark as Present</>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ParticipantCard;
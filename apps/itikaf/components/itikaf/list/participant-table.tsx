import React from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@repo/ui/components/ui/table";
import { Button } from "@repo/ui/components/ui/button";
import { Badge } from "@repo/ui/components/ui/badge";
import { CheckCircle, XCircle, UserCheck, UserX } from "lucide-react";
import { Participant } from "@/types/participant";
import { useParticipants } from "@/contexts/participants-context";

interface ParticipantTableProps {
  participants: Participant[];
}

const formatField = (key: string, value: unknown): string => {
  if (key === "bod") {
    try {
      const date = new Date(value as string);
      return date.toLocaleDateString();
    } catch (e) {
      console.error(e);
    }
  }
  return String(value);
};

const ParticipantTable: React.FC<ParticipantTableProps> = ({ participants }) => {
  const { filterState, toggleAttendance } = useParticipants();
  const { visibleFields } = filterState;

  return (
    <div className="w-full overflow-auto animate-fade-in rounded-lg border">
      <Table>
        <TableHeader className="bg-secondary">
          <TableRow>
            <TableHead className="font-medium">Name</TableHead>
            {visibleFields
              .filter(field => field !== "name")
              .map((field) => (
                <TableHead key={field} className="font-medium">
                  {field.replace(/-/g, " ").replace(/_/g, " ")}
                </TableHead>
              ))}
            <TableHead className="font-medium">Status</TableHead>
            <TableHead className="font-medium">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {participants.map((participant) => (
            <TableRow key={participant.id} className="hover:bg-muted/50 transition-colors">
              <TableCell className="font-medium">{participant.name}</TableCell>
              {visibleFields
                .filter(field => field !== "name")
                .map((field) => (
                  <TableCell key={field} className="max-w-[200px] truncate">
                    {field === "keluarga" && participant.keluarga ? (
                      participant.keluarga.length > 0 ? (
                        <span>{participant.keluarga.length} members</span>
                      ) : (
                        <span>None</span>
                      )
                    ) : (
                      formatField(field, participant[field])
                    )}
                  </TableCell>
                ))}
              <TableCell>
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
              </TableCell>
              <TableCell>
                <Button
                  variant={participant.isPresent ? "outline" : "default"}
                  size="sm"
                  onClick={() => participant.name && toggleAttendance(participant.name)}
                  className="whitespace-nowrap"
                >
                  {participant.isPresent ? (
                    <><UserX className="w-4 h-4 mr-1" /> Mark Absent</>
                  ) : (
                    <><UserCheck className="w-4 h-4 mr-1" /> Mark Present</>
                  )}
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ParticipantTable;
import React from "react";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@repo/ui/components/ui/popover";
import { Button } from "@repo/ui/components/ui/button";
import { Checkbox } from "@repo/ui/components/ui/checkbox";
import { SlidersHorizontal } from "lucide-react";
import { useParticipants } from "@/contexts/participants-context";
import { ParticipantField } from "@/types/participant";

const FieldSelector: React.FC = () => {
  const { filterState, toggleFieldVisibility } = useParticipants();

  // All possible fields
  const allFields: ParticipantField[] = [
    "id",
    "name",
    "sex",
    "bod",
    "age",
    "phone",
    "alamat_ktp",
    "alamat_domisili",
    "emergency_contact",
    "bersama",
    "keluarga"
  ];

  const formatFieldName = (field: string): string => {
    return field
      .replace(/-/g, " ")
      .replace(/_/g, " ")
      .split(" ")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <SlidersHorizontal className="h-4 w-4" />
          <span>Fields</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-4" align="end">
        <h3 className="font-medium mb-3">Visible Fields</h3>
        <div className="space-y-2">
          {allFields.map((field) => (
            <div key={field} className="flex items-center space-x-2">
              <Checkbox 
                id={`field-${field}`}
                checked={filterState.visibleFields.includes(field)}
                onCheckedChange={() => toggleFieldVisibility(field)}
              />
              <label 
                htmlFor={`field-${field}`}
                className="text-sm cursor-pointer flex-1"
              >
                {formatFieldName(field)}
              </label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default FieldSelector;
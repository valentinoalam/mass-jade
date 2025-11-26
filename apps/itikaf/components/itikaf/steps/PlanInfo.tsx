"use client";
import { UseFormReturn } from "react-hook-form";
import { RegistrationFormData } from "@/lib/validations/form";
import { Checkbox } from "@repo/ui/components/ui/checkbox";
import { ToggleGroup, ToggleGroupItem } from "@repo/ui/components/ui/toggle-group";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@repo/ui/components/ui/form";
import { Switch } from "../../ui/switch";
import { useState } from "react";

// type PlanInfoData = z.infer<typeof planSchema>;
interface PlanInfoProps {
  form: UseFormReturn<RegistrationFormData>;
}

const days = Array.from({ length: 10 }, (_, i) => (i + 21).toString());
export function PlanInfo({ form }: PlanInfoProps) {
  const [isPenuh, setIsPenuh] = useState(false);
  return (
    <>
      <FormField
        control={form.control}
        name="term1"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md p-4">
            <FormControl>
              <Checkbox checked={field.value} onCheckedChange={field.onChange} />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel>Saya menyatakan bahwa data-data yang saya isi adalah benar.</FormLabel>
            </div>
          </FormItem>
        )}
      />
      <div>
        <h2 className="text-lg font-semibold mb-4">Rencana Itikaf</h2>
        
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">
            Kosongkan di hari anda berhalangan mengikuti i&apos;tikaf:
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm">Itikaf Penuh</span>
            <Switch
              checked={form.watch('rencana_itikaf')?.length === 10}
              onCheckedChange={(checked) => {
                if (checked) {
                  form.setValue('rencana_itikaf', days);
                  if(!isPenuh) setIsPenuh(true);
                  const result = form.watch('rencana_itikaf');
                    console.log(result)
                } else {
                  // Deselect all days
                  form.setValue('rencana_itikaf', []);
                  setIsPenuh(false)
                }
              }}
            />
          </div>
        </div>
        
        <FormField
          control={form.control}
          name="rencana_itikaf"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <ToggleGroup
                  type="multiple"
                  value={field.value}
                  onValueChange={(values) => {
                    if (!isPenuh) {
                      field.onChange(values);
                    }
                  }}
                  disabled={isPenuh}
                  className="flex flex-wrap gap-2"
                >
                  {days.map((day) => (
                    <ToggleGroupItem
                      key={day}
                      value={day}
                      aria-label={`Hari ke-${day}`}
                      className="w-12 h-12"
                      disabled={isPenuh}
                    >
                      {day}
                    </ToggleGroupItem>
                  ))}
                </ToggleGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </>
  );
}
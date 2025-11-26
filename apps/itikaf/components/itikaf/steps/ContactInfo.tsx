"use client";
import { UseFormReturn } from "react-hook-form";

import { Input } from "@repo/ui/components/ui/input";
import { RegistrationFormData } from "@/lib/validations/form";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@repo/ui/components/ui/form";
import useDebouncedValidation from "@/hooks/debounce";
interface ContactInfoProps {
  form: UseFormReturn<RegistrationFormData>;
}

export function ContactInfo({ form }: ContactInfoProps) {
  const [inputNamaValue, setInputNamaValue] = useDebouncedValidation('kontakDarurat.nama', form, 1000);
  return (
    <>
      <h2 className="text-lg font-semibold mb-4">Kontak Darurat</h2>
      <div className="space-y-4">
      <FormField
        control={form.control}
        name="kontakDarurat.nama"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nama</FormLabel>
            <FormControl>
              <Input {...field} 
                value={inputNamaValue || field.value}
                onChange={(e) => {
                  setInputNamaValue(e.target.value);
                  form.clearErrors('kontakDarurat.nama'); // Clear errors immediately
                }}
                placeholder="Nama kontak darurat" 
                className={form.formState.errors.kontakDarurat?.nama && "border-destructive"}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="kontakDarurat.phone1"
        render={({ field }) => (
          <FormItem>
            <FormLabel>No. Telp 1</FormLabel>
            <div className="flex">
              <div className="flex items-center bg-muted px-3 rounded-l-md border border-r-0 border-input">+62</div>
              <FormControl>
                <Input {...field} 
                  value={field.value} 
                  placeholder="8123456789" type="tel" maxLength={12} 
                  className={`${form.formState.errors.kontakDarurat?.phone1 && "border-destructive"} rounded-l-none`}
                  />
              </FormControl>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
      </div>
    </>
  );
}
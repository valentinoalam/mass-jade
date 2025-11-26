"use client";

import { Checkbox } from "@repo/ui/components/ui/checkbox";
// import { Label } from "@repo/ui/components/ui/label";
import { RegistrationFormData } from "@/lib/validations/form";
// import { CheckedState } from "@radix-ui/react-checkbox";
import { UseFormReturn } from "react-hook-form";

import { FormField, FormItem, FormControl, FormMessage } from "../../ui/form";
interface TermsInfoProps {
  form: UseFormReturn<RegistrationFormData>
}


export function TermsInfo({ form }: TermsInfoProps) {

  const currentDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold">Persetujuan</h2>
        <span className="text-sm text-gray-500">{currentDate}</span>
      </div>

      <div className="space-y-4">
        <FormField
          control={form.control}
          name="terms.term2"
          render={({ field }) => (
            <FormItem className="flex items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <label className="text-sm font-medium leading-none">
                  Saya bersedia untuk tidak membawa anak berusia di bawah 12 tahun.
                </label>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="terms.term3"
          render={({ field }) => (
            <FormItem className="flex items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <label className="text-sm font-medium leading-none">
                  Saya bertanggung-jawab penuh atas barang pribadi yang saya bawa selama i&apos;tiqaf.
                </label>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="terms.term4"
          render={({ field }) => (
            <FormItem className="flex items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <label className="text-sm font-medium leading-none">
                  Saya bersedia menjaga keamanan, kebersihan, dan kenyamanan lingkungan masjid.
                </label>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="terms.term5"
          render={({ field }) => (
            <FormItem className="flex items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <label className="text-sm font-medium leading-none">
                  Saya bersedia untuk mematuhi peraturan yang ditetapkan oleh panitia masjid.
                </label>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
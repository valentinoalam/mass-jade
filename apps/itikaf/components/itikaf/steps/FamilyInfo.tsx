"use client";
import { useFieldArray, UseFormReturn, } from "react-hook-form";

import { Button } from "@repo/ui/components/ui/button";
import { Input } from "@repo/ui/components/ui/input";
import { RegistrationFormData } from "@/lib/validations/form";
import { Plus, Trash2 } from "lucide-react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@repo/ui/components/ui/form";
import { Select } from "../../ui/select";
import { Card } from "../../ui/card";
import { Key, useEffect } from "react";
interface FamilyInfoProps {
  form: UseFormReturn<RegistrationFormData>;
}

const ageGroups = [
  { value: '0-12', label: '0-12 tahun' },
  { value: '13-17', label: '13-17 tahun' },
  { value: '18-25', label: '18-25 tahun' },
  { value: '26-35', label: '26-35 tahun' },
  { value: '36-50', label: '36-50 tahun' },
  { value: '50+', label: '50+ tahun' },
];
export function FamilyInfo({ form }: FamilyInfoProps) {
  const { setValue, watch } = form;
  const denganKeluarga = watch('denganKeluarga');

  useEffect(() => {
    if (denganKeluarga) {
      setValue('data_anggota.anggota', [{
        nama: '',
        keterangan: '',
        kelompokUsia: '13-17',
      }]);
    }
  }, [denganKeluarga, setValue]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "data_anggota.anggota"
  });

  return (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Daftar anggota</h2>
            <p className="text-sm text-gray-500 mt-1">
              Apabila bersama anggota keluarga, Klik tombol (+), dan mohon diisi keterangannya
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => append({ nama: "", keterangan: "", kelompokUsia: "18-25" })}
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Tambah Anggota
            </Button>
          </div>

          <div className="space-y-4">
            {fields.map((field: { id: Key | null | undefined; }, index: number) => (
              <Card key={field.id} className="p-4">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-sm font-medium">Anggota {index + 1}</h3>
                  {index > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => remove(index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name={`data_anggota.anggota.${index}.nama`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <Input {...field}
                          placeholder="Masukkan nama lengkap" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name={`data_anggota.anggota.${index}.keterangan`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Keterangan Hubungan</FormLabel>
                        <FormControl>
                          <Input placeholder="Contoh: Istri, Anak, dll" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name={`data_anggota.anggota.${index}.kelompokUsia`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kelompok Usia</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <select className="w-full rounded-md border border-input bg-background px-3 py-2">
                              {ageGroups.map((age) => (
                                <option key={age.value} value={age.value}>
                                  {age.label}
                                </option>
                              ))}
                            </select>
                          </FormControl>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </Card>
                // {index > 0 && (
                //   <Button
                //     type="button"
                //     variant="destructive"
                //     size="icon"
                //     onClick={() => removeAnggota(index)}
                //   >
                //     <Trash2 className="h-4 w-4" />
                //   </Button>
                // )}
            ))}
          </div>
          {/* <Button
            type="button"
            variant="outline"
            onClick={addAnggota}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Tambah anggota keluarga
          </Button> */}
        </div>
  );
}
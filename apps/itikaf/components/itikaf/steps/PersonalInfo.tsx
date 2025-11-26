"use client";
import { UseFormReturn } from "react-hook-form";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { personalInfoSchema, RegistrationFormData } from "@/lib/validations/form";
import { Input } from "@repo/ui/components/ui/input";
import { Checkbox } from "@repo/ui/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@repo/ui/components/ui/select";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@repo/ui/components/ui/form";
import Camera from "@repo/ui/components/ui/camera/camera";
import { Dialog, DialogTrigger, DialogContent, DialogTitle } from "@repo/ui/components/ui/dialog";
import { UploadIcon, CameraIcon, Loader2 } from "lucide-react";
import { z } from "zod";
import useDebouncedValidation from "@/hooks/debounce";
import { CameraProvider } from "@repo/ui/components/ui/camera/camera-provider";
import { useState } from "react";
import { Button } from "@repo/ui/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

type PersonalInfoData = z.infer<typeof personalInfoSchema>;
interface PersonalInfoProps {
  formData: PersonalInfoData;
  setFormData: (data: PersonalInfoData) => void;
  form: UseFormReturn<RegistrationFormData>;
}

export function PersonalInfo({ form }: PersonalInfoProps) {
  const {setValue, control, formState, clearErrors} = form
  const [inputValue, setInputValue] = useDebouncedValidation('nama', form, 1000);
  const [showDialog, setShowDialog] = useState(false);
  const [uploading, setUploading] = useState(false)
  const { toast } = useToast()
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const uploadToGoogleDrive = async (imageData: string, fileName: string) => {
    setUploading(true)
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "/api"}/upload`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: imageData,
          fileName,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to upload image")
      }

      const data = await response.json()
      // Store the Google Drive file ID and URL
      setValue("idCardPhoto", data.fileId, { shouldValidate: true })
      setValue("idCardPhotoUrl", data.webViewLink, { shouldValidate: true })

      toast({
        title: "Upload successful",
        description: "ID card photo uploaded to Google Drive",
      })
    } catch (error) {
      console.error("Error uploading image:", error)
      toast({
        title: "Upload failed",
        description: "Failed to upload ID card photo",
        variant: "destructive",
      })
    } finally {
      setUploading(false)
    }
  }

  const handleCapturedImage = async (images: string[]) => {
    if (images.length > 0) {
      await uploadToGoogleDrive(images[0], `id_card_${Date.now()}.jpg`)
    }
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = async () => {
        setPreviewUrl(reader.result as string);
        await uploadToGoogleDrive(reader.result as string, file.name)
      }
      reader.readAsDataURL(file)
    }
  }
  return (
    <CameraProvider>
      <FormField
        control={control}
        name="nama"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Nama lengkap</FormLabel>
            <FormControl>
              <Input
                {...field}
                value={inputValue || ''}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  clearErrors('nama'); // Clear errors immediately
                }}
                className={formState.errors.nama && "border-destructive"}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="tanggalLahir"
        render={({ field }) => {
          // Calculate max date (12 years ago from today)
          const maxDate = new Date();
          maxDate.setFullYear(maxDate.getFullYear() - 12);
          const maxDateString = maxDate.toISOString().split('T')[0];
      
          return (
            <FormItem>
              <FormLabel>Tanggal Lahir</FormLabel>
              <FormControl>
                <Input
                  type="date"
                  {...field}
                  max={maxDateString}
                  value={field.value || ''}
                  className={formState.errors.tanggalLahir && "border-destructive"}
                />
              </FormControl>
              <FormMessage>
                {formState.errors.tanggalLahir?.message}
              </FormMessage>
            </FormItem>
          );
        }}
      />

      <FormField
        control={control}
        name="jenisKelamin"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Jenis Kelamin</FormLabel>
            <Select 
              onValueChange={field.onChange} 
              value={field.value} 
              defaultValue={field.value}
              >
              <FormControl className={formState.errors.jenisKelamin && "border-destructive"}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih jenis kelamin" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="Pria">Pria</SelectItem>
                <SelectItem value="Wanita">Wanita</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="noWA"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Phone</FormLabel>
            <div className="flex">
              <div className="flex items-center bg-muted px-3 rounded-l-md border border-r-0 border-input">+62</div>
              <FormControl>
                <Input
                  {...field}
                  value={field.value} 
                  className="rounded-l-none border-none focus:outline-none focus:border-none focus:ring-0"
                  placeholder="(812)-345-67890"
                  type="tel"
                  maxLength={12}
                />
              </FormControl>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Email (optional)</FormLabel>
            <FormControl>
              <Input {...field} value={field.value as string} type="email" placeholder="abu@ubaidah.com" />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="idCardPhoto"
        render={({  }) => (
          <FormItem>
            <FormLabel>Foto KTP</FormLabel>
            <FormControl>
              <div className="space-y-4">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 bg-gray-50">
                  {uploading ? (
                    <div className="flex flex-col items-center justify-center py-4">
                      <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                      <p className="text-sm text-gray-500">Uploading to Google Drive...</p>
                    </div>
                  ) : previewUrl ? (
                    <div className="relative w-full">
                      <Image height={192} width={192}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        src={previewUrl || "/placeholder.svg"}
                        alt="ID Card"
                        className="max-h-48 mx-auto object-cover rounded-md"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2 text-white"
                        onClick={() => {
                          setValue("idCardPhoto", "", { shouldValidate: true })
                          setValue("idCardPhotoUrl", "", { shouldValidate: true })
                          setPreviewUrl(null)
                        }}
                      >
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <p className="text-sm text-gray-500 mb-4">Upload atau ambil foto KTP</p>
                      <div className="flex flex-wrap justify-center gap-4">
                        <Dialog open={showDialog} onOpenChange={(open) => setShowDialog(open)}>
                          
                          <DialogTrigger asChild>
                            <Button variant="outline">
                              <CameraIcon className="mr-2 h-4 w-4" />
                              Ambil Foto
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="h-svh w-svw max-w-full p-0">
                            <VisuallyHidden asChild>
                              <DialogTitle>Document Upload</DialogTitle>
                            </VisuallyHidden>
                            <Camera
                              onClosed={() => {
                                setShowDialog(false)
                              }}
                              onCapturedImages={handleCapturedImage}
                            />
                          </DialogContent>
                        </Dialog>

                        <div className="relative">
                          <Button variant="outline" className="relative">
                            <UploadIcon className="mr-2 h-4 w-4" />
                            Upload File
                            <input
                              type="file"
                              accept="image/*"
                              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              onChange={handleFileUpload}
                            />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="denganKeluarga"
        render={({ field }) => (
          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
            <FormControl>
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </FormControl>
            <div className="space-y-1 leading-none">
              <FormLabel>Membawa keluarga</FormLabel>
            </div>
          </FormItem>
        )}
      />
    </CameraProvider>
  );
}
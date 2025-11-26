"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { signIn } from "next-auth/react";
import { useForm, UseFormReturn } from "react-hook-form";

// Placeholder components until the actual components are created
const PersonalInfo = ({ form }: StepComponentProps) => <div>Personal Info Component</div>;
const AddressInfo = ({ form }: StepComponentProps) => <div>Address Info Component</div>;
const ContactInfo = ({ form }: StepComponentProps) => <div>Contact Info Component</div>;
const FamilyInfo = ({ form }: StepComponentProps) => <div>Family Info Component</div>;
const PlanInfo = ({ form }: StepComponentProps) => <div>Plan Info Component</div>;
const TermsInfo = ({ form }: StepComponentProps) => <div>Terms Info Component</div>;
const StepIndicator = ({ steps, currentStep }: { steps: any[]; currentStep: number }) => <div>Step Indicator</div>;
const clearAllCache = () => {};
type Regional = { propinsi: string; kabupaten: string; kecamatan: string; kelurahan: string; };
import { Button } from "@repo/ui/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@repo/ui/components/ui/card";
// import { addressSchema, contactSchema, familySchema, personalInfoSchema, planSchema, registrationSchema, termsSchema, type RegistrationFormData } from "@/lib/validations/form";

// Temporary schemas until the validation file is created
const personalInfoSchema = z.object({ nama: z.string(), email: z.string() });
const familySchema = z.object({ denganKeluarga: z.boolean() });
const addressSchema = z.object({ alamatKTP: z.object({ komplek: z.string() }) });
const contactSchema = z.object({ kontakDarurat: z.object({ nama: z.string() }) });
const planSchema = z.object({ rencana_itikaf: z.array(z.string()) });
const termsSchema = z.object({ terms: z.object({ term2: z.boolean() }) });
const registrationSchema = z.object({
  nama: z.string(),
  email: z.string(),
  jenisKelamin: z.string(),
  denganKeluarga: z.boolean(),
  alamatKTP: z.object({ komplek: z.string() }),
  kontakDarurat: z.object({ nama: z.string() }),
  rencana_itikaf: z.array(z.string()),
  terms: z.object({ term2: z.boolean() })
});
type RegistrationFormData = z.infer<typeof registrationSchema>;
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Progress } from "@repo/ui/components/ui/progress";
import { CheckCircle2 } from "lucide-react";
import { Form } from "@repo/ui/components/ui/form";
import { toast } from "@/hooks/use-toast";


type StepIcon = "user" | "home" | "phone" | "users" | "calendar" | "file-text";

interface StepComponentProps {
  form: UseFormReturn<RegistrationFormData>;
}

const startItikaf = 21

type Denizen = "local" | "luar";

export default function RegistrationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const warga = searchParams.get('warga') as Denizen;
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const defaultData: RegistrationFormData = {
    // Personal Info
    nama: "",
    noWA: "",
    email: "",
    idCardPhotoUrl:"",
    idCardPhoto:"",
    tanggalLahir: "",
    // noWA: "",
    jenisKelamin: "Pria",
    // kelompokUmur: "40-60",
    denganKeluarga: false,
    // Family Info
    data_anggota: {
      anggota: []
    },
  
    // Address Info
    alamatKTP: warga === "local" 
      ? ({
          komplek: "Persada-Kemala",
          jalan: "",
        }) 
      : ({
          komplek: "Lainnya",
          komplek_lainnya: "",
          jalan: "",
          kodepos: "17145",
          regional: {
            propinsi: "32",
            kabupaten: "3275",
            kecamatan: "3275060",
            kelurahan: "3275060008"
          }
        }),
    // alamatDomisili: {
    //   equalKTP: true,
    //   alamatDom: ""
    // },
    
    // Contact Info
    kontakDarurat: {
      nama: "",
      phone1: ""
    },
    
    // Plan Info
    term1: false,
    rencana_itikaf: Array.from({length: 10}, (_, i) => (i + startItikaf).toString()),
    
    // Terms
    terms: {
      term2: false,
      term3: false,
      term4: false,
      term5: false
    }
  };
  const form = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: defaultData
  });

  // Watch for changes to denganKeluarga
  const denganKeluarga = form.watch("denganKeluarga")
  const steps = useMemo(() => [
    {
      title: "Data Pribadi",
      component: PersonalInfo,
      fields: Object.keys(personalInfoSchema.shape),
      icon: "user" as StepIcon
    },
    {
      title: "Keluarga",
      component: FamilyInfo,
      icon: "users" as StepIcon,
      fields:Object.keys(familySchema.shape),
      condition: () => form.getValues("denganKeluarga") === true,
    },
    {
      title: "Tempat Tinggal",
      component: AddressInfo,
      fields: Object.keys(addressSchema.shape),
      icon: "home" as StepIcon
    },
    {
      title: "Kontak",
      component: ContactInfo,
      fields:Object.keys(contactSchema.shape),
      icon: "phone" as StepIcon
    },
    {
      title: "Rencana",
      component: PlanInfo,
      fields:Object.keys(planSchema.shape),
      icon: "calendar" as StepIcon
    },
    {
      title: "Persetujuan",
      component: TermsInfo,
      fields:Object.keys(termsSchema.shape),
      icon: "file-text" as StepIcon
    }
  ], [form]);

  // Update step filtering logic
  const filteredSteps = useMemo(() =>  steps.filter(step => 
    !step.condition || step.condition()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  ), [steps, denganKeluarga]);
  
  // Adjust current step when filtered steps change
  useEffect(() => {
    if (currentStep >= filteredSteps.length) {
      setCurrentStep(Math.max(0, filteredSteps.length - 1))
    }
  }, [filteredSteps, currentStep])

  const handleNext = async () => {
    const addrFieldsToValidate = [
      'alamatKTP.komplek',
      'alamatKTP.jalan',
      ...(form.getValues('alamatKTP.komplek') === 'Lainnya' ? [
        'alamatKTP.komplek_lainnya',
        'alamatKTP.kodepos',
        'alamatKTP.regional.propinsi',
        'alamatKTP.regional.kabupaten',
        'alamatKTP.regional.kecamatan',
        'alamatKTP.regional.kelurahan'
      ] : [])
    ];
    const fieldsToValidate = filteredSteps[currentStep].title === "Tempat Tinggal"? addrFieldsToValidate : filteredSteps[currentStep].fields;
    const isStepValid = await form.trigger(fieldsToValidate as Parameters<typeof form.trigger>[0]);
    if (isStepValid) 
      setCurrentStep(prev => Math.min(prev + 1, filteredSteps.length - 1));
  };

  const handlePrevious = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const convertRegionalData = (regionalIds: {
    propinsi: string;
    kabupaten: string;
    kecamatan: string;
    kelurahan: string;
  }) => {
    // Get all cached data
    const provinces: Array<{id: string; name: string}> = JSON.parse(localStorage.getItem('provinces_cache') || '[]');
    const regencies: Array<{id: string; name: string}> = JSON.parse(
      localStorage.getItem(`regencies_${regionalIds.propinsi}_cache`) || '[]'
    );
    const districts: Array<{id: string; name: string}> = JSON.parse(
      localStorage.getItem(`districts_${regionalIds.kabupaten}_cache`) || '[]'
    );
    const villages: Array<{id: string; name: string}> = JSON.parse(
      localStorage.getItem(`villages_${regionalIds.kecamatan}_cache`) || '[]'
    );
  
    return {
      propinsi: provinces.find(p => p.id === regionalIds.propinsi)?.name || regionalIds.propinsi,
      kabupaten: regencies.find(r => r.id === regionalIds.kabupaten)?.name || regionalIds.kabupaten,
      kecamatan: districts.find(d => d.id === regionalIds.kecamatan)?.name || regionalIds.kecamatan,
      kelurahan: villages.find(v => v.id === regionalIds.kelurahan)?.name || regionalIds.kelurahan
    };
  };

  const onSubmit = async (data: RegistrationFormData) => {
    setIsSubmitting(true);

    // foreach data.alamatKTP.regional if propinsi then localStorage.getItem('provinces_cache') find the right id and get the name as ValueAnimationOptions, do for the rest of regional properties;
    try {
      if (data.alamatKTP?.komplek === 'Lainnya' && data.alamatKTP.regional) {
        data.alamatKTP.regional = convertRegionalData(data.alamatKTP.regional as Regional);
      }
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/itikaf/participants/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        const data = await response.json()
        toast({
          title: "Pendaftaran Berhasil",
          description: "Terima kasih telah mendaftar untuk kegiatan itikaf Ramadhan 1446 H",
          variant: "default",
        })

        // Auto-login the user with NextAuth
        if (data.user && data.user.name) {
          try {
            // Sign in the user with NextAuth
            const signInResult = await signIn("credentials", {
              name: data.user.name,
              redirect: false,
            })

            if (signInResult?.error) {
              console.error("Error signing in:", signInResult.error)
              toast({
                title: "Login Gagal",
                description: "Gagal masuk setelah pendaftaran. Silakan coba login manual.",
                variant: "destructive",
              })
            } else {
              // Redirect to home after successful registration and login
              setTimeout(() => {
                router.push("/")
              }, 2000)
            }
          } catch (error) {
            console.error("Error signing in after registration:", error)
            toast({
              title: "Login Gagal",
              description: "Gagal masuk setelah pendaftaran. Silakan coba login manual.",
              variant: "destructive",
            })
          }
        }
      } else {
        const errorData = await response.json()
        toast({
          title: "Pendaftaran Gagal",
          description: errorData.message || "Silakan coba lagi.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      toast({
        title: "Terjadi Kesalahan",
        description: "Silakan coba lagi nanti.",
        variant: "destructive",
      })
    } finally {
      clearAllCache()
      setIsSubmitting(false)
      router.push("/")
    }
  };

  // Cast the component prop with proper typing
  const CurrentStepComponent = filteredSteps[currentStep]?.component as unknown as React.FC<StepComponentProps>;
  const progress = ((currentStep + 1) / steps.length) * 100;
  // debug validasi
  useEffect(() => {
    const subscription = form.watch((value: any, { name, type }: { name?: string; type?: string }) => {
      console.log("Form changes:", { value, name, type })
    });
    console.log("Initial komplek value:", form.getValues("alamatKTP.komplek"));
    return () => {
      if (subscription && typeof subscription.unsubscribe === 'function') {
        subscription.unsubscribe();
      }
    };
  }, [form]);

  // Cek error validasi
  console.log("Form errors:", form.formState.errors);

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 to-blue-100 flex items-center justify-center p-4">
      <div className="container max-w-3xl mx-auto px-4">
        <Card className="p-6 w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">
              {filteredSteps[currentStep]?.title || 'Loading...'}
            </CardTitle>
            <Progress value={progress} className="h-2" />
            <StepIndicator 
              steps={filteredSteps} 
              currentStep={currentStep} 
            />
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="mt-8">
                <CurrentStepComponent form={form} />
                
                <div className="mt-8 flex justify-between">
                  {currentStep > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrevious}
                    >
                      ← Kembali
                    </Button>
                  )}
                  
                  {currentStep < filteredSteps.length - 1 ? (
                    <Button
                      type="button"
                      className="ml-auto"
                      onClick={handleNext}
                    >
                      Lanjut →
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="ml-auto"
                    >
                      {isSubmitting ? "Mengirim..." : "Kirim"}
                      {!isSubmitting && <CheckCircle2 className="w-4 h-4 ml-2" />}
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
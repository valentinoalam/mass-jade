'use client'
// import { redirect } from 'next/navigation';
import { Button } from "@repo/ui/components/ui/button"
import { ChevronRight } from "lucide-react"
import { WordRotate } from "@repo/ui/components/ui/word-rotate"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@repo/ui/components/ui/card"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@repo/ui/components/ui/dialog';
import { RadioGroup } from '@repo/ui/components/ui/radio-group';
import { Label } from '@repo/ui/components/ui/label';
import { useEffect, useState } from 'react';
import { type Settings, useSettings } from "@/contexts/settings-context"
import { useRouter } from "next/navigation";
import { useItikafStatus } from "@/hooks/use-itikaf-status"

const calculateGenderQuotas = (womanRatio: string, totalQuota: number) => {
  let maleQuota, femaleQuota;

  if (womanRatio.includes('%')) {
    const femalePercentage = parseFloat(womanRatio) / 100;
    femaleQuota = Math.round(totalQuota * femalePercentage);
    maleQuota = totalQuota - femaleQuota;
  } else if (womanRatio.includes('/') || womanRatio.includes(':')) {
    // Case: Ratio format (e.g., "1:3" or "1/3")
    const [femaleRatio, maleRatio] = womanRatio.split(/[:/]/).map(Number);
    if (maleRatio === undefined || femaleRatio === undefined) {
      throw new Error("Invalid ratio format. Expected 'X:Y' or 'X/Y'.");
    }
    const totalRatio = maleRatio + femaleRatio;
    
    maleQuota = Math.round((maleRatio / totalRatio) * totalQuota);
    femaleQuota = totalQuota - maleQuota; // Ensure total remains consistent
  } else {
    throw new Error("Invalid format for womanRatio. Use 'X%' or 'X:Y'.");
  }

  return { maleQuota, femaleQuota };
};
const calculateRemainingLocalQuota = (womanRatio: string, localQuota: number, localRegisteredMale: number, localRegisteredFemale: number) => {
  let localMaleQuota, localFemaleQuota;

  // Determine local male and female quota
  if (womanRatio.includes('%')) {
    const femalePercentage = parseFloat(womanRatio) / 100;
    localFemaleQuota = Math.round(localQuota * femalePercentage);
    localMaleQuota = localQuota - localFemaleQuota;
  } else if (womanRatio.includes('/') || womanRatio.includes(':')) {
    const [maleRatio, femaleRatio] = womanRatio.split(/[:/]/).map(Number);
    if (maleRatio === undefined || femaleRatio === undefined) {
      throw new Error("Invalid ratio format. Expected 'X:Y' or 'X/Y'.");
    }
    const totalRatio = maleRatio + femaleRatio;
    
    localMaleQuota = Math.round((maleRatio / totalRatio) * localQuota);
    localFemaleQuota = localQuota - localMaleQuota;
  } else {
    throw new Error("Invalid format for womanRatio. Use 'X%' or 'X:Y'.");
  }

  // Calculate remaining quotas
  const remainingLocalMale = Math.max(0, localMaleQuota - localRegisteredMale);
  const remainingLocalFemale = Math.max(0, localFemaleQuota - localRegisteredFemale);

  return { remainingLocalMale, remainingLocalFemale };
};
const calculateRemainingOtherQuota = (womanRatio: string, otherQuota: number, otherRegisteredMale: number, otherRegisteredFemale: number) => {
  let otherMaleQuota, otherFemaleQuota;

  // Determine male and female quota for other/outside
  if (womanRatio.includes('%')) {
    const femalePercentage = parseFloat(womanRatio) / 100;
    otherFemaleQuota = Math.round(otherQuota * femalePercentage);
    otherMaleQuota = otherQuota - otherFemaleQuota;
  } else if (womanRatio.includes('/') || womanRatio.includes(':')) {
    const [maleRatio, femaleRatio] = womanRatio.split(/[:/]/).map(Number);
    if (maleRatio === undefined || femaleRatio === undefined) {
      throw new Error("Invalid ratio format. Expected 'X:Y' or 'X/Y'.");
    }
    const totalRatio = maleRatio + femaleRatio;
    
    otherMaleQuota = Math.round((maleRatio / totalRatio) * otherQuota);
    otherFemaleQuota = otherQuota - otherMaleQuota;
  } else {
    throw new Error("Invalid format for womanRatio. Use 'X%' or 'X:Y'.");
  }

  // Calculate remaining quotas
  const remainingOtherMale = Math.max(0, otherMaleQuota - otherRegisteredMale);
  const remainingOtherFemale = Math.max(0, otherFemaleQuota - otherRegisteredFemale);

  return { remainingOtherMale, remainingOtherFemale };
};

const calculateQuotas = (
  settings: Settings,
  maleRegistered: number,
  femaleRegistered: number,
  localMaleRegistered: number,
  localFemaleRegistered: number,
  otherMaleRegistered: number,
  otherFemaleRegistered: number,
) => {
  const { localQuota, freeQuota, womanRatio } = settings;
  const totalQuota = localQuota + freeQuota;
  const  {maleQuota, femaleQuota} = calculateGenderQuotas(womanRatio, totalQuota)
  const { remainingLocalMale, remainingLocalFemale } = calculateRemainingLocalQuota(womanRatio, localQuota, localMaleRegistered, localFemaleRegistered)
  const { remainingOtherMale, remainingOtherFemale } = calculateRemainingOtherQuota(womanRatio, freeQuota, otherMaleRegistered, otherFemaleRegistered)
  // Calculate remaining slots
  return {
    male: {
      total: maleQuota,
      remaining: Math.max(maleQuota - maleRegistered, 0),
    },
    female: {
      total: femaleQuota,
      remaining: Math.max(femaleQuota - femaleRegistered, 0),
    },
    local: {
      total: localQuota,
      remaining: {
        male: remainingLocalMale,
        female: remainingLocalFemale,
      }
    },
    outside: {
      total: freeQuota,
      remaining: {
        male: remainingOtherMale,
        female: remainingOtherFemale,
      }
    },
  };
};

type Gender = "male" | "female";

export default  function ItikafAuth() {
  const router = useRouter();  
  const { settings } = useSettings();
  const { isInOpenRegistrationDate, loading, error } = useItikafStatus();
  const handleButtonClick = (warga: "local" | "luar", gender: Gender) => {
    router.push(`/pendaftaran?warga=${warga}&gender=${gender}`);
  };
  const [step, setStep] = useState(1); // 1: gender selection, 2: residency selection
  const [gender, setGender] = useState<Gender | null>(null);
  const [open, setOpen] = useState(false);
  const [buttonReady, setButtonReady] = useState(false);
  const [quotas, setQuotas] = useState({
    male: {
      total: 0,
      remaining: 0,
    },
    female: {
      total: 0,
      remaining: 0,
    },
    local: {
      total: 0,
      remaining: {male:0, female:0}, // Adjust if local is separate
    },
    outside: {
      total: 0,
      remaining: {male:0, female:0}, // Adjust if outside is separate
    },
  });

  useEffect(() => {
    const fetchRegistrationCounts = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || "/api"}/itikaf/statistics`);
         
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const { gender, registeredLocalMale, registeredLocalFemale, registeredOutsideMale, registeredOutsideFemale } = await response.json();

        const maleRegistered = gender.male ?? 0;
        const femaleRegistered = gender.female ?? 0;
        // Update state with new calculated quotas
        setQuotas(calculateQuotas(settings, maleRegistered, femaleRegistered, registeredLocalMale, registeredLocalFemale, registeredOutsideMale, registeredOutsideFemale));
        setButtonReady(true)
      } catch (error) {
        console.error("Error fetching registration data:", error);
      }
    };

    fetchRegistrationCounts();
  }, [settings]); // Re-run if settings change


  useEffect(()=>{
    console.log(quotas);
  },[quotas])
  const handleGenderSelect = (selectedGender: string) => {
    setGender(selectedGender as Gender);
    setStep(2);
  };

  const resetDialog = () => {
    setStep(1);
    setGender(null);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <main className="relative min-h-screen">
      <div className="bg-linear-to-b from-sky-600/[.15] via-transparent max-w-[85rem] mx-auto px-0 sm:px-4 md:px-6 lg:px-8 py-14 space-y-8">
          <div className="object-cover relative overflow-clip flex flex-col justify-center shadow-lg gap-3 mx-auto w-full sm:w-4/5 h-96 sm:h-[480px] bg-white rounded-xl">
            <div className="bg-grid-pattern absolute w-full h-full opacity-75">
              {/* <Image
                src="/bg.jpg?height=480&width=800"
                alt="Background"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 80vw"
              /> */}
            </div>
            <Card className="bg-white border-double z-10 w-md md:w-max max-w-11/12 h-max mx-auto p-3 sm:p-5 border rounded-lg sm:rounded-xl">
              {/* Title */}
              <CardHeader className="max-w-full py-2 sm:py-3 mx-auto text-center">
                <CardTitle className="block text-lg pt-2 sm:text-xl md:text-4xl lg:text-5xl xl:text-6xl font-black font-oswald text-yellow-500 text-wrap tablet:text-3xl laptop:text-6xl">
                  Marhaban Ramadhan 1445 H
                </CardTitle>
                <CardDescription className="px-1 sm:px-2 text-sm sm:text-base md:text-xl lg:text-2xl font-light text-wrap">
                  Carilah lailatul qadar pada sepuluh malam terakhir pada bulan
                  <span className="font-bold"> Ramadhan</span>.
                </CardDescription>
              </CardHeader>

              {/* Dialog Trigger Button */}
              <CardContent className="z-10 gap-4 flex flex-col md:flex-row justify-center">
                { isInOpenRegistrationDate ? 
                buttonReady && quotas.male.remaining <= 0 && quotas.female.remaining <= 0 ? (
                  <div className="bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-md">
                    <p>Mohon maaf, Pendaftaran telah ditutup karena telah mencukupi kuota</p>
                  </div>
                ) : (
                <Dialog open={open} onOpenChange={(isOpen) => {
                  setOpen(isOpen);
                  if (!isOpen) resetDialog();
                }}>
                  <DialogTrigger asChild>
                    <Button disabled={quotas.male.remaining <= 0 && quotas.female.remaining <= 0}
                      variant="default" 
                      className="group flex bg-linear-to-tl from-green-600/90 to-teal-600/85 hover:from-green-600 hover:to-teal-600 shadow-transparent hover:shadow-teal-700/50 ps-4 rounded-full">
                        <span className="self-center inline-block text-sm text-white me-0.5">Pendaftaran Itikaf</span>
                        
                          <ChevronRight className="shrink-0 transition-transform size-4 group-hover:translate-x-1.5" />
                    </Button>
                  </DialogTrigger>
                  
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="text-center font-bold text-xl">
                        {step === 1 ? 'Pilih Jenis Kelamin' : 'Pilih Asal Jamaah'}
                      </DialogTitle>
                    </DialogHeader>
                    
                    {step === 1 ? (
                      // Gender selection step
                      <div className="grid gap-6 py-4">
                        <RadioGroup className="grid grid-cols-2 gap-4">
                          <div className="flex flex-col items-center gap-2">
                            <Button 
                              key={quotas.male.remaining}
                              onClick={() => handleGenderSelect('male')}
                              className="w-full h-24 bg-blue-500 hover:bg-blue-600"
                              disabled={quotas.male.remaining <= 0}
                            >
                              Laki-laki
                            </Button>
                            <Label className="text-sm text-center">
                              {quotas.male.remaining > 0 
                                ? `Tersisa ${quotas.male.remaining} dari ${quotas.male.total} kuota` 
                                : "Kuota telah penuh"}
                            </Label>
                          </div>
                          
                          <div className="flex flex-col items-center gap-2">
                            <Button 
                              onClick={() => handleGenderSelect('female')} 
                              className="w-full h-24 bg-pink-500 hover:bg-pink-600"
                              disabled={quotas.female.remaining <= 0}
                            >
                              Perempuan
                            </Button>
                            <Label className="text-sm text-center">
                              {quotas.female.remaining > 0 
                                ? `Tersisa ${quotas.female.remaining} dari ${quotas.female.total} kuota` 
                                : "Kuota telah penuh"}
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    ) : (
                      // Residency selection step
                      <div className="grid gap-6 py-4">
                        <RadioGroup className="grid grid-cols-1 gap-4">
                          <div className="flex flex-col items-center gap-2">
                            <Button 
                              className="w-full bg-green-600 hover:bg-green-700"
                              onClick={() => handleButtonClick("local", gender as Gender)}
                              disabled={quotas.local.remaining[gender as Gender] <= 0}
                            >
                              Warga Persada dan Pengairan
                            </Button>
                            <Label className="text-sm text-center">
                              {quotas.local.remaining[gender as Gender] > 0 
                                ? `Tersisa ${quotas.local.remaining[gender as Gender]} dari ${quotas.local.total} kuota` 
                                : "Kuota telah penuh"}
                            </Label>
                          </div>
                          
                          <div className="flex flex-col items-center gap-2">
                            <Button 
                              variant="secondary"
                              className="w-full"
                              onClick={() => handleButtonClick("luar", gender as Gender)}
                              disabled={quotas.outside.remaining[gender as Gender] <= 0}
                            >
                              Jamaah Luar Komplek
                            </Button>
                            <Label className="text-sm text-center">
                              {quotas.outside.remaining[gender as Gender] > 0 
                                ? `Tersisa ${quotas.outside.remaining[gender as Gender]} dari ${quotas.outside.total} kuota` 
                                : "Kuota telah penuh"}
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>
                    )}
                    
                    <DialogFooter className="flex justify-between">
                      {step === 2 && (
                        <Button variant="outline" onClick={() => setStep(1)}>
                          Kembali
                        </Button>
                      )}
                      <Button variant="outline" onClick={() => setOpen(false)}>
                        Tutup
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              ) : <div className="bg-red-600 text-white text-sm font-semibold px-4 py-2 rounded-md shadow-md">
                    <p>Masa Registrasi telah berakhir</p>
                  </div>}
              </CardContent>
              <CardFooter>
                <WordRotate
                  className="text-xl mx-auto max-w-2xl italic container duration-1000 h-max font-bold text-black dark:text-white"
                  words={[
                    "Seorang muslim adalah orang yang membuat seorang muslim merasa aman dari lisan dan tangannya. (Bukhari dan Muslim)", 
                    "Sebaik-baik kalian adalah orang yang mempelajari dan mengajarkan Al-Quran. (HR. Tirmidzi)",
                    "Sebaik-baik sedekah adalah ketika seorang muslim mempelajari ilmu [agama] dan kemudian mengajarkannya kepada saudara-saudaranya yang muslim. (Ibnu Majah)",
                    "Barangsiapa yang tidak memiliki rasa kasih sayang, maka tidak ada rasa kasih sayang untuk dirinya sendiri. (Bukhari, Muslim, Tirmizi, Abu Dawud, Ahmad bin Hunmbal)"
                  ]}
                  duration={7000}
                />
              </CardFooter>
              {/* <p className="relative w-4/6 p-1 mx-auto text-center bg-white rounded-md">
                Pendaftaran telah ditutup, form ini hanya sebagai demo, tapi data yang anda berikan akan tetap kami simpan
                untuk pemberitahuan kegiatan berikutnya
              </p> */}
            </Card>

          </div>
        </div>
    </main>
  )
}


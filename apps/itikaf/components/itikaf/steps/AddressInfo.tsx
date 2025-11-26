"use client";

import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { RegistrationFormData } from "@/lib/validations/form";
// import type { RegistrationFormData } from "@/lib/validations/form";
import axios from "axios";
import { Input } from "@repo/ui/components/ui/input";
// import { Checkbox } from "@repo/ui/components/ui/checkbox";
// import { Textarea } from "@repo/ui/components/ui/textarea";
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

interface AddressInfoProps {
  form: UseFormReturn<RegistrationFormData>;
}
interface RegionOption {
  value: string;
  label: string;
}

export interface Regional{
    propinsi: string;
    kabupaten: string;
    kecamatan: string;
    kelurahan: string;

}

const allowedProvinceIds = ["31", "32", "33", "34", "35"]; // DKI, Jabar, Jateng, DIY, Jatim
const defaultRegional=  {
  propinsi: "32",
  kabupaten: "3275",
  kecamatan: "3275060",
  kelurahan: "3275060008"
}

const CACHE_KEYS = {
  PROVINCES: 'provinces_cache',
  REGENCIES: (id: string) => `regencies_${id}_cache`,
  DISTRICTS: (id: string) => `districts_${id}_cache`,
  VILLAGES: (id: string) => `villages_${id}_cache`,
};

// Simplified local storage helpers
const getCachedData = (key: string) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

const setCachedData = (key: string, data: unknown) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Function to clear all cache entries
export function clearAllCache() {
  // Clear static provinces cache
  localStorage.removeItem(CACHE_KEYS.PROVINCES);

  // Clear dynamic caches using pattern matching
  const allKeys = Object.keys(localStorage);
  
  // Match patterns for dynamic keys
  const patterns = [
    /^regencies_.*_cache$/,  // Matches regencies_ANY_ID_cache
    /^districts_.*_cache$/,  // Matches districts_ANY_ID_cache
    /^villages_.*_cache$/    // Matches villages_ANY_ID_cache
  ];

  allKeys.forEach(key => {
    if (patterns.some(pattern => pattern.test(key))) {
      localStorage.removeItem(key);
    }
  });
}
export function AddressInfo({ form }: AddressInfoProps) {
  const [provinces, setProvinces] = useState<RegionOption[]>([]);
  const [regencies, setRegencies] = useState<RegionOption[]>([]);
  const [districts, setDistricts] = useState<RegionOption[]>([]);
  const [villages, setVillages] = useState<RegionOption[]>([]);

  const fetchWithCache = async (url: string, cacheKey: string) => {
    // Check cache first
    const cachedData = getCachedData(cacheKey);
    if (cachedData) return cachedData;

    // Fetch fresh data if no cache
    const response = await axios.get(url);
    const data = response.data;
    
    // Save to cache
    setCachedData(cacheKey, data);
    return data;
  };

  const handleRegionalChange = async (field: string, value: string) => {
    const newRegional = {
      [field]: value,
    };

    // Clear dependent fields
    if (field === "propinsi") {
      newRegional.kabupaten = "";
      newRegional.kecamatan = "";
      newRegional.kelurahan = "";
      setRegencies([]);
      setDistricts([]);
      setVillages([]);
    } else if (field === "kabupaten") {
      newRegional.kecamatan = "";
      newRegional.kelurahan = "";
      setDistricts([]);
      setVillages([]);
    } else if (field === "kecamatan") {
      newRegional.kelurahan = "";
      setVillages([]);
    }

    // Fetch dependent data
    if (field === "propinsi" && value) {
      const response = await fetchWithCache(
        `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${value}.json`,
        CACHE_KEYS.REGENCIES(value)
      );
      console.log(response)
      setRegencies(response.map((item: {id:string; name: string}) => ({
        value: item.id,
        label: item.name
      })));
    } else if (field === "kabupaten" && value) {
      const response = await fetchWithCache(
        `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${value}.json`,
        CACHE_KEYS.DISTRICTS(value)
      );
      setDistricts(response.map((item: {id:string; name: string}) => ({
        value: item.id,
        label: item.name
      })));
    } else if (field === "kecamatan" && value) {
      const response = await fetchWithCache(
        `https://www.emsifa.com/api-wilayah-indonesia/api/villages/${value}.json`,
        CACHE_KEYS.VILLAGES(value)
      );
      setVillages(response.map((item: {id:string; name: string}) => ({
        value: item.id,
        label: item.name
      })));
    }
  };

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        let data = getCachedData(CACHE_KEYS.PROVINCES);
        
        if (!data) {
          const response = await axios.get(
            "https://www.emsifa.com/api-wilayah-indonesia/api/provinces.json"
          );
          data = response.data;
          setCachedData(CACHE_KEYS.PROVINCES, data);
        }

        setProvinces(
          data
            .filter((item: { id: string }) => allowedProvinceIds.includes(item.id))
            .map((item: { id: string; name: string }) => ({
              value: item.id,
              label: item.name.replace("Daerah Istimewa ", "DI ") // Format Yogyakarta
            }))
        );
      } catch (error) {
        console.error("Error fetching provinces:", error);
      }
    };

    fetchProvinces();
  }, []);

  useEffect(() => {
    // Load initial data if regional values exist
    const loadInitialData = async () => {
      const { propinsi, kabupaten, kecamatan } = defaultRegional as Regional;
      
      if (propinsi) {
        const response = await axios.get(
          `https://www.emsifa.com/api-wilayah-indonesia/api/regencies/${propinsi}.json`
        );
        setRegencies(response.data.map((item: {id:string; name: string}) => ({
          value: item.id,
          label: item.name
        })));
      }
      
      if (kabupaten) {
        const response = await axios.get(
          `https://www.emsifa.com/api-wilayah-indonesia/api/districts/${kabupaten}.json`
        );
        setDistricts(response.data.map((item: {id:string; name: string}) => ({
          value: item.id,
          label: item.name
        })));
      }
      
      if (kecamatan) {
        const response = await axios.get(
          `https://www.emsifa.com/api-wilayah-indonesia/api/villages/${kecamatan}.json`
        );
        setVillages(response.data.map((item: {id:string; name: string}) => ({
          value: item.id,
          label: item.name
        })));
      }
    };

    loadInitialData();
  }, []);

  return (
      <div className="space-y-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Alamat</h2>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="alamatKTP.komplek"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Komplek</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih komplek" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Persada-Kemala">Persada-Kemala</SelectItem>
                      <SelectItem value="Pengairan">Pengairan</SelectItem>
                      <SelectItem value="Lainnya">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {form.watch("alamatKTP.komplek") === "Lainnya" && (
              <FormField
                control={form.control}
                name="alamatKTP.komplek_lainnya"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nama Komplek/Perumahan</FormLabel>
                    <FormControl>
                      <Input {...field}                 
                      id="komplek_lainnya"
                      value={field.value as string}
                      placeholder="Nama perumahan"
                      required />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="alamatKTP.jalan"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Jalan</FormLabel>
                  <FormControl>
                    <Input 
                      {...field}  
                      value={field.value || ""}
                      placeholder="Nama jalan, no rumah" 
                      className={form.formState.errors.alamatKTP?.jalan && "border-destructive"}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {form.watch("alamatKTP.komplek") === "Lainnya" && (
              <>
                <FormField
                  control={form.control}
                  name="alamatKTP.kodepos"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Kode Pos</FormLabel>
                      <FormControl>
                        <Input 
                          {...field} 
                          value={field.value as string} 
                          placeholder="Kode pos" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="alamatKTP.regional.propinsi"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Propinsi</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            handleRegionalChange("propinsi", value);
                          }}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih propinsi" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {provinces.map((province) => (
                              <SelectItem key={province.value} value={province.value}>
                                {province.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="alamatKTP.regional.kabupaten"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kabupaten/Kota</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            handleRegionalChange("kabupaten", value);
                          }}
                          value={field.value}
                          disabled={!form.watch("alamatKTP.regional.propinsi")}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih kabupaten/kota" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {regencies.map((regency) => (
                              <SelectItem key={regency.value} value={regency.value}>
                                {regency.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="alamatKTP.regional.kecamatan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kecamatan</FormLabel>
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            handleRegionalChange("kecamatan", value);
                          }}
                          value={field.value}
                          disabled={!form.watch("alamatKTP.regional.kabupaten")}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih kecamatan" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {districts.map((district) => (
                              <SelectItem key={district.value} value={district.value}>
                                {district.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="alamatKTP.regional.kelurahan"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Kelurahan</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                          disabled={!form.watch("alamatKTP.regional.kecamatan")}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih kelurahan" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {villages.map((village) => (
                              <SelectItem key={village.value} value={village.value}>
                                {village.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* <div>
          <h2 className="text-lg font-semibold mb-4">Alamat Domisili</h2>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="alamatDomisili.equalKTP"
              render={({ field }) => (
                <FormItem className="flex items-center space-x-2">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <FormLabel>Sama dengan di KTP</FormLabel>
                  <FormMessage />
                </FormItem>
              )}
            />

            {!form.watch("alamatDomisili.equalKTP") && (
              <FormField
                control={form.control}
                name="alamatDomisili.alamatDom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Alamat Domisili</FormLabel>
                    <FormControl>
                      <Textarea {...field} value={field.value as string}
                        onChange={(e) => handleDomisiliChange("alamatDom", e.target.value)} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </div>
        </div> */}
      </div>
  );
}
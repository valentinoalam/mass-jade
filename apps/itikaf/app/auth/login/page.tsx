"use client"

import { useState } from "react"
import { signIn } from "next-auth/react";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { Button } from "@repo/ui/components/ui/button"
import { Input } from "@repo/ui/components/ui/input"
import { Label } from "@repo/ui/components/ui/label"
import { Alert, AlertDescription } from "@repo/ui/components/ui/alert"
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter()
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
    },
  })
  
  const onSubmit = async (data: { name: string }) => {
    setIsSubmitting(true)
    setFormError(null)

    try {
      const result = await signIn("credentials", {
        name: data.name,
        redirect: false,
      });

      if (result?.error) {
        throw new Error( "Maaf, nama yang anda masukan tidak terdaftar.");
      }

      if (result?.ok) {
        toast.success("Successfully logged in!");
        Cookies.set("attendeeName", data.name, { expires: 16 });
      }

      // Redirect to home page
      router.push("/itikaf")
    } catch (error) {
      if (error instanceof Error) {
        setFormError(error.message)
      } else {
        setFormError("Terjadi error. Coba lagi nanti.")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="mb-24 bg-[#F7F8FA] rounded-xl p-8 mx-auto my-5 sm:mt-12 max-w-[450px]">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {formError && (
          <Alert variant="destructive">
            <AlertDescription>{formError}</AlertDescription>
          </Alert>
        )}
        <div className="space-y-2">
          <Label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Partisipan</Label>
          <Input
            id="name"
            disabled={isSubmitting}
            placeholder="Nama Anda"
            {...register("name", {
              required: "Masukkan nama Anda",
            })}
            aria-describedby="name-description"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          />
          {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
          <p id="name-description" className="text-sm text-muted-foreground">
            Masukkan nama anda yang telah terdaftar di form
          </p>
        </div>

        {/* Uncomment to add email, password and remember me fields
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="Email address"
            {...register("email", { 
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email address"
              },
              maxLength: {
                value: 255,
                message: "Email cannot exceed 255 characters"
              }
            })}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            placeholder="Password"
            {...register("password", { 
              required: "Password is required",
              pattern: {
                value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})/,
                message: "The Password must at least 8 characters long and contain at least one number, one uppercase and one lowercase character."
              }
            })}
          />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <Checkbox id="remember_me" />
          <Label htmlFor="remember_me">Remember me</Label>
        </div>
        */}

        <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </Button>
      </form>
    </div>
  )
}


"use client"

import { CheckCircle } from "lucide-react"

export default function SuccessStep() {
  return (
    <div className="text-center py-8">
      <div className="flex justify-center mb-4">
        <CheckCircle className="h-16 w-16 text-green-500" />
      </div>
      <h2 className="text-2xl font-bold mb-2">Submission Successful!</h2>
      <p className="text-muted-foreground">
        Thank you for completing the form. Your information has been submitted successfully.
      </p>
    </div>
  )
}


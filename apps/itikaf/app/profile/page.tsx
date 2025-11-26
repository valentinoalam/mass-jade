"use client"

import { UserProfile } from "@/components/itikaf/user-profile"
import { ProtectedRoute } from "@/components/layout/protected-route"

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <div className="container py-12">
        <h1 className="text-2xl font-bold mb-1 text-center">Akun Anda</h1>
        <UserProfile />
      </div>
    </ProtectedRoute>
  )
}


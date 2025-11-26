import { SettingsProvider } from "@/contexts/settings-context"
import type { Metadata } from "next";
import { Toaster } from "@repo/ui/components/ui/toaster";
import { Toaster as Sonner } from "@repo/ui/components/ui/sonner";
import { NavBar } from "@/components/itikaf/nav-bar";

export const metadata: Metadata = {
  title: "Itikaf Management System",
  description: "Application for Ramadhan Itikaf registration and attendance",
}
// export const metadata: Metadata = {
//   title: 'Itikaf App',
//   description: 'Application for Ramadhan Itikaf registration and management',
// };
export default function LandingPageLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {

    return (
        <SettingsProvider>
          <NavBar />
          {children}
          <Toaster />
          <Sonner />
        </SettingsProvider>
  );
  }
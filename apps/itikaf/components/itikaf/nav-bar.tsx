"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut, useSession } from "next-auth/react";
import { Button } from "@repo/ui/components/ui/button"
import { 
  Home, 
  User, 
  LogIn, 
  LogOut, 
  ChevronLeft, 
  FileText, 
  Settings,
  LayoutDashboard, 
} from "lucide-react"
import Logo from "@repo/ui/components/ui/logo";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export function NavBar() {
  const pathname = usePathname(); // Get the current path
  const { data: session, status } = useSession()

  const isActive = (path: string) => pathname === path;

  // Check if user is admin - you may need to adjust this logic based on your user roles
  const isAdmin = session?.user?.role === "admin"; // More flexible role checking
  
  
  // Don't show back button on home page
  const showBackButton = pathname !== "/"
  const isMobile = useIsMobile();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeIndicator = (active: boolean) => 
    active && (
      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-linear-to-r from-primary to-primary/60 rounded-full transform origin-left animate-[scale-in_0.2s_ease-out]" />
    );

const navItems = [
    { 
      path: "/itikaf/auth", 
      label: "Home", 
      icon: Home, 
      showAlways: true,
      ariaLabel: "Navigate to Home" 
    },
    { 
      path: "/itikaf/docs", 
      label: "Docs", 
      icon: FileText, 
      showAlways: true,
      ariaLabel: "View Documentation" 
    },
    { 
      path: "/itikaf/settings", 
      label: "Settings", 
      icon: Settings, 
      showIf: isAdmin,
      ariaLabel: "Access Admin Settings" 
    },
    { 
      path: "/itikaf/dashboard/daftar-peserta", 
      label: "Dashboard", 
      icon: LayoutDashboard, 
      showIf: isAdmin,
      ariaLabel: "Access Admin Dashboard" 
    },
    { 
      path: "/itikaf/profile", 
      label: "Profile", 
      icon: User, 
      showIf: status === "authenticated",
      ariaLabel: "View User Profile" 
    },
  ];

  const NavButton = ({ 
    path, 
    label, 
    Icon, 
    active, 
    ariaLabel 
  }: { 
    path: string, 
    label: string, 
    Icon: React.ElementType, 
    active: boolean, 
    ariaLabel?: string 
  }) => {
    const buttonClass = cn(
      "relative flex items-center gap-2 transition-all duration-300 group", 
      isMobile ? "flex-col py-3 px-1" : "py-2 px-3",
      active 
        ? "text-primary font-semibold" 
        : "text-foreground/80 hover:text-primary hover:bg-accent/50 rounded-md"
    );

    const iconClass = cn(
      "transition-transform group-hover:scale-110", 
      active ? "text-primary" : "text-muted-foreground",
      isMobile && "h-5 w-5"
    );

    return (
      <Link 
        href={path} 
        className={buttonClass}
        aria-label={ariaLabel}
      >
        <Icon className={iconClass} />
        <span className={cn("transition-opacity", isMobile && "text-xs")}>
          {label}
        </span>
        {activeIndicator(active)}
      </Link>
    );
  };

  const filteredNavItems = navItems.filter(item => item.showAlways || item.showIf);

  const MobileNavigation = () => (
    <div 
      className="fixed bottom-0 left-0 right-0 z-50 
      bg-background/90 backdrop-blur-lg border-t border-border 
      shadow-[0_-2px_4px_rgba(0,0,0,0.05)]"
    >
      <div className="container flex justify-between items-center">
        {filteredNavItems
          .map((item) => (
            <div key={item.path} className="flex-1 text-center">
              <NavButton 
                path={item.path} 
                label={item.label} 
                Icon={item.icon} 
                active={isActive(item.path)}
                ariaLabel={item.ariaLabel}
              />
            </div>
          ))}
        
        {status === "authenticated" ? (
          <div className="flex-1 text-center">
            <Button
              variant="ghost"
              className="flex flex-col py-3 px-1 w-full h-full text-muted-foreground hover:text-destructive"
              onClick={() => signOut({ callbackUrl: "/" })}
              aria-label="Logout"
            >
              <LogOut className="h-5 w-5" />
              <span className="text-xs">Logout</span>
            </Button>
          </div>
        ) : (
          <div className="flex-1 text-center">
            <NavButton 
              path="/login" 
              label="Login" 
              Icon={LogIn} 
              active={isActive("/login")}
              ariaLabel="Login to your account"
            />
          </div>
        )}
      </div>
    </div>
  );
  const DesktopNavigation = () => (
    <div 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled 
          ? "bg-background/90 backdrop-blur-lg shadow-md" 
          : "bg-transparent"
      )}
    >
      <div className="container flex justify-between items-center py-4">
        <div className="flex items-center gap-4">
          {showBackButton && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.history.back()}
              aria-label="Go back"
              className="hover:bg-accent/50 rounded-md"
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              <span>Back</span>
            </Button>
          )}
          
          <Link href="/" aria-label="Home">
            <Logo />
          </Link>
          
          <nav className="hidden md:flex items-center space-x-1">
            {filteredNavItems
              .map((item) => (
                <NavButton 
                  key={item.path}
                  path={item.path} 
                  label={item.label} 
                  Icon={item.icon} 
                  active={isActive(item.path)}
                  ariaLabel={item.ariaLabel}
                />
              ))}
          </nav>
        </div>

        <div className="flex items-center">
          {status === "authenticated" ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="hover:text-destructive flex items-center gap-2"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          ) : (
            <Link href="/itikaf/auth">
              <Button 
                variant={isActive("/itikaf/auth") ? "default" : "outline"} 
                size="sm" 
                className="transition-all duration-300"
                aria-label="Login to your account"
              >
                <LogIn className="h-4 w-4 mr-2" />
                <span>Login</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {isMobile ? <MobileNavigation /> : <DesktopNavigation />}
      <div className="h-16" />
    </>
  );
};



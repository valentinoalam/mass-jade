"use client";

import { User, Home, Phone, Users, Calendar, FileText, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
const icons = {
  user: User,
  home: Home,
  phone: Phone,
  users: Users,
  calendar: Calendar,
  "file-text": FileText
};

interface StepIndicatorProps {
  steps: Array<{
    title: string;
    icon: keyof typeof icons;
  }>;
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className="w-full">
  <ol role="list" className="flex w-full items-center justify-between text-sm font-medium">
    {steps.map((step, index) => {
      const Icon = icons[step.icon];
      const isLastStep = index === steps.length - 1;
      
      return (
        <li 
          key={step.title} 
          className="flex flex-1 items-center"
        >
          <div className="flex flex-col items-center gap-2 flex-1">
            {/* Step circle and icon */}
            <div className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-full",
              index <= currentStep 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted text-muted-foreground"
            )}>
              <Icon className="h-5 w-5" />
              {index < currentStep && <CheckCircle2 className="w-4 h-4 ml-1 inline absolute bottom-0 right-0 fill-background text-black" />}
            </div>

            {/* Step title */}
            <span className="hidden sm:block text-xs text-center">
              {step.title}
            </span>
          </div>

          {/* Connector line (not after last step) */}
          {!isLastStep && (
            <div className={cn(
              "flex-1 h-0.5 mx-2",
              index < currentStep ? "bg-primary" : "bg-muted"
            )} />
          )}
        </li>
      );
    })}
  </ol>
</nav>
  );
}
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { StepIndicator } from "./StepIndicator";

const STEPS = ["Restore", "Send", "Confirm"];

interface WizardShellProps {
  currentStep: number;
  children: ReactNode;
}

function WizardShell({ currentStep, children }: WizardShellProps) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background">
      <header className="w-full border-b bg-card px-6 py-4">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          <h1 className="font-heading text-lg font-semibold">ADA Transfer</h1>
          <Badge variant="secondary">Preprod</Badge>
        </div>
      </header>
      <div className="w-full max-w-4xl px-6 pt-8">
        <StepIndicator currentStep={currentStep} steps={STEPS} />
      </div>
      <main className="w-full max-w-4xl px-6 py-8">{children}</main>
    </div>
  );
}

export { WizardShell };

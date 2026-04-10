import { useState, useCallback } from "react";
import { WizardShell } from "@/components/wizard/WizardShell";
import { RestoreWalletStep } from "@/components/steps/RestoreWalletStep";
import { SendAdaStep } from "@/components/steps/SendAdaStep";
import { ConfirmationStep } from "@/components/steps/ConfirmationStep";
import { WalletInfo } from "@/components/wallet/WalletInfo";
import { UtxoBreakdown } from "@/components/wallet/UtxoBreakdown";
import { TxHistory } from "@/components/wallet/TxHistory";
import { useWallet } from "@/hooks/useWallet";

function App() {
  const { address } = useWallet();
  const [currentStep, setCurrentStep] = useState(1);
  const [recipient, setRecipient] = useState("");
  const [amountAda, setAmountAda] = useState(0);

  const handleRestoreNext = useCallback(() => {
    setCurrentStep(2);
  }, []);

  const handleSendNext = useCallback((addr: string, amount: number) => {
    setRecipient(addr);
    setAmountAda(amount);
    setCurrentStep(3);
  }, []);

  const handleReset = useCallback(() => {
    setCurrentStep(2);
    setRecipient("");
    setAmountAda(0);
  }, []);

  const showSidebar = address !== null && currentStep >= 2;

  return (
    <WizardShell currentStep={currentStep}>
      <div className="flex gap-8">
        <div className={showSidebar ? "flex-1" : "w-full"}>
          {currentStep === 1 && (
            <RestoreWalletStep onNext={handleRestoreNext} />
          )}
          {currentStep === 2 && (
            <SendAdaStep onNext={handleSendNext} />
          )}
          {currentStep === 3 && (
            <ConfirmationStep
              recipient={recipient}
              amountAda={amountAda}
              onReset={handleReset}
            />
          )}
        </div>
        {showSidebar && (
          <aside className="hidden w-80 shrink-0 flex-col gap-4 lg:flex">
            <WalletInfo />
            <UtxoBreakdown />
            <TxHistory />
          </aside>
        )}
      </div>
    </WizardShell>
  );
}

export default App;

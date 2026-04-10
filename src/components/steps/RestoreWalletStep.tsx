import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, AlertCircle } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";

interface RestoreWalletStepProps {
  onNext: () => void;
}

function RestoreWalletStep({ onNext }: RestoreWalletStepProps) {
  const { restore, loading, error, clearError, address } = useWallet();
  const [mnemonicText, setMnemonicText] = useState("");

  const handleRestore = async () => {
    const words = mnemonicText
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length !== 24) return;
    await restore(words);
  };

  const isValid = mnemonicText.trim().split(/\s+/).filter(Boolean).length === 24;

  if (address) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet Restored</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Your wallet has been successfully restored.
          </p>
          <Button onClick={onNext}>Continue to Send ADA</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Restore Wallet</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="flex flex-col gap-2">
          <Label htmlFor="mnemonic">Seed Phrase (24 words)</Label>
          <Textarea
            id="mnemonic"
            placeholder="Enter your 24-word seed phrase separated by spaces..."
            value={mnemonicText}
            onChange={(e) => {
              setMnemonicText(e.target.value);
              if (error) clearError();
            }}
            rows={4}
            disabled={loading}
          />
          {!isValid && mnemonicText.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {mnemonicText.trim().split(/\s+/).filter(Boolean).length}/24 words
            </p>
          )}
        </div>
        <Button onClick={handleRestore} disabled={!isValid || loading}>
          {loading && <Loader2 className="size-4 animate-spin" data-icon="inline-start" />}
          Restore Wallet
        </Button>
      </CardContent>
    </Card>
  );
}

export { RestoreWalletStep };

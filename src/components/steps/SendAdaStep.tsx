import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Loader2, AlertCircle } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useTransaction } from "@/hooks/useTransaction";

interface SendAdaStepProps {
  onNext: (recipient: string, amount: number) => void;
}

function SendAdaStep({ onNext }: SendAdaStepProps) {
  const { balanceAda } = useWallet();
  const { feeEstimate, estimating, error, estimateFee, reset } =
    useTransaction();
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  const amountNum = parseFloat(amount) || 0;
  const remaining = balanceAda - amountNum - feeEstimate;
  const hasInsufficientBalance = amountNum > 0 && remaining < 0;
  const canReview =
    recipient.length > 0 &&
    amountNum > 0 &&
    !hasInsufficientBalance &&
    !estimating &&
    feeEstimate > 0;

  useEffect(() => {
    if (recipient && amountNum > 0) {
      const timer = setTimeout(() => estimateFee(recipient, amountNum), 500);
      return () => clearTimeout(timer);
    } else {
      reset();
    }
  }, [recipient, amountNum, estimateFee, reset]);

  const handleAmountChange = (val: string) => {
    if (val === "" || /^\d*\.?\d{0,6}$/.test(val)) {
      setAmount(val);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Send ADA</CardTitle>
        <CardDescription>
          Balance: <span className="font-medium text-foreground">{balanceAda.toFixed(6)} ADA</span>
        </CardDescription>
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
          <Label htmlFor="recipient">Recipient Address</Label>
          <Input
            id="recipient"
            placeholder="addr_test1..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="amount">Amount (ADA)</Label>
          <Input
            id="amount"
            type="text"
            inputMode="decimal"
            placeholder="0.0"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
          />
        </div>
        <Separator />
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Fee estimate</span>
            {estimating ? (
              <Loader2 className="size-3.5 animate-spin text-muted-foreground" />
            ) : feeEstimate > 0 ? (
              <span>{feeEstimate.toFixed(6)} ADA</span>
            ) : (
              <span className="text-muted-foreground">--</span>
            )}
          </div>
          {amountNum > 0 && feeEstimate > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Remaining after send</span>
              {hasInsufficientBalance ? (
                <Badge variant="destructive">Insufficient ADA</Badge>
              ) : (
                <span>{remaining.toFixed(6)} ADA</span>
              )}
            </div>
          )}
        </div>
        <Button
          onClick={() => onNext(recipient, amountNum)}
          disabled={!canReview}
        >
          Review Transaction
        </Button>
      </CardContent>
    </Card>
  );
}

export { SendAdaStep };

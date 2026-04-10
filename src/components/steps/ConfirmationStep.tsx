import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Loader2, AlertCircle, ExternalLink, CheckCircle2 } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { useTransaction } from "@/hooks/useTransaction";
import { truncateMiddle } from "@/lib/mesh";

interface ConfirmationStepProps {
  recipient: string;
  amountAda: number;
  onReset: () => void;
}

function ConfirmationStep({ recipient, amountAda, onReset }: ConfirmationStepProps) {
  const { address, balanceAda } = useWallet();
  const { feeEstimate, submitting, txHash, error, submit } =
    useTransaction();

  const totalCost = amountAda + feeEstimate;

  if (txHash) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="size-5 text-emerald-500" />
            Transaction Submitted
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Tx Hash</span>
              <span className="font-mono text-xs">{truncateMiddle(txHash, 16, 8)}</span>
            </div>
          </div>
          <a
            className="inline-flex"
            href={`https://preprod.cardanoscan.io/transaction/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline">
              View on Cardanoscan
              <ExternalLink className="size-3.5" data-icon="inline-end" />
            </Button>
          </a>
          <Separator />
          <Button onClick={onReset}>Send Another</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Confirm Transaction</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        <div className="flex flex-col gap-3 rounded-lg border bg-muted/50 p-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">From</span>
            <span className="font-mono text-xs">{address ? truncateMiddle(address) : "—"}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">To</span>
            <span className="font-mono text-xs">{truncateMiddle(recipient)}</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Amount</span>
            <span>{amountAda.toFixed(6)} ADA</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Fee</span>
            <span>{feeEstimate.toFixed(6)} ADA</span>
          </div>
          <Separator />
          <div className="flex items-center justify-between font-medium">
            <span>Total</span>
            <span>{totalCost.toFixed(6)} ADA</span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span>Remaining</span>
            <span>{(balanceAda - totalCost).toFixed(6)} ADA</span>
          </div>
        </div>
        <Button
          onClick={() => submit(recipient, amountAda)}
          disabled={submitting}
        >
          {submitting && <Loader2 className="size-4 animate-spin" data-icon="inline-start" />}
          Confirm & Send
        </Button>
      </CardContent>
    </Card>
  );
}

export { ConfirmationStep };

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/hooks/useWallet";
import { truncateMiddle, lovelaceToAda } from "@/lib/mesh";
import type { Asset } from "@meshsdk/core";

interface TxIo {
  output?: {
    address?: string;
    amount?: Asset[];
  };
}

function TxHistory() {
  const { txHistory, address } = useWallet();

  if (!address || txHistory.length === 0) return null;

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        {txHistory.map((tx) => {
          const inputs = (tx.inputs ?? []) as TxIo[];
          const outputs = (tx.outputs ?? []) as TxIo[];

          const sent = inputs.some((input) => input.output?.address === address);
          const lovelaceOutput = outputs
            .find((output) => output.output?.address !== address)
            ?.output?.amount?.find((asset) => asset.unit === "lovelace");

          return (
            <div
              key={tx.hash}
              className="flex items-center justify-between text-sm"
            >
              <code className="text-xs text-muted-foreground">
                {truncateMiddle(tx.hash, 10, 4)}
              </code>
              <div className="flex items-center gap-2">
                <span>
                  {lovelaceOutput
                    ? `${lovelaceToAda(lovelaceOutput.quantity).toFixed(2)} ADA`
                    : "—"}
                </span>
                <Badge variant={sent ? "outline" : "secondary"}>
                  {sent ? "sent" : "received"}
                </Badge>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export { TxHistory };

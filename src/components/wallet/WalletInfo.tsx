import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw } from "lucide-react";
import { useWallet } from "@/hooks/useWallet";
import { truncateMiddle } from "@/lib/mesh";
import { useState } from "react";

function WalletInfo() {
  const { address, balanceAda, refresh } = useWallet();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!address) return null;

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Wallet
          <Button variant="ghost" size="icon-sm" onClick={refresh}>
            <RefreshCw className="size-3.5" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <div className="flex justify-center">
          <div className="rounded-lg border bg-white p-2">
            <QRCodeSVG value={address} size={128} level="M" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <code className="flex-1 truncate text-xs text-muted-foreground">
            {truncateMiddle(address, 12, 8)}
          </code>
          <Button variant="ghost" size="icon-xs" onClick={handleCopy}>
            <Copy className="size-3" />
          </Button>
          {copied && (
            <span className="text-xs text-emerald-500">Copied!</span>
          )}
        </div>
        <div className="text-center">
          <span className="text-2xl font-semibold">{balanceAda.toFixed(2)}</span>
          <span className="ml-1 text-sm text-muted-foreground">ADA</span>
        </div>
      </CardContent>
    </Card>
  );
}

export { WalletInfo };

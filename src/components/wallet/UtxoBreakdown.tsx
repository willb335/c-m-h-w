import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useWallet } from "@/hooks/useWallet";
import { truncateMiddle, lovelaceToAda } from "@/lib/mesh";

function UtxoBreakdown() {
  const { utxos } = useWallet();

  if (utxos.length === 0) return null;

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>UTXO Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tx Hash</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {utxos.map((utxo, idx) => {
              const lovelace = utxo.output.amount.find(
                (asset) => asset.unit === "lovelace"
              );
              return (
                <TableRow key={`${utxo.input.txHash}-${idx}`}>
                  <TableCell className="font-mono text-xs">
                    {truncateMiddle(utxo.input.txHash, 10, 4)}:{utxo.input.outputIndex}
                  </TableCell>
                  <TableCell className="text-right">
                    {lovelace ? `${lovelaceToAda(lovelace.quantity).toFixed(2)} ADA` : "—"}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export { UtxoBreakdown };

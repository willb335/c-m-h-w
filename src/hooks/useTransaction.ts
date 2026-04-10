import { useState, useCallback } from "react";
import { MeshTxBuilder } from "@meshsdk/transaction";
import { useWallet } from "./useWallet";
import { getProvider, adaToLovelace, NETWORK_ID } from "@/lib/mesh";

interface UseTransactionReturn {
  feeEstimate: number;
  estimating: boolean;
  submitting: boolean;
  txHash: string | null;
  error: string | null;
  estimateFee: (recipient: string, amountAda: number) => Promise<void>;
  submit: (recipient: string, amountAda: number) => Promise<string | null>;
  reset: () => void;
}

export function useTransaction(): UseTransactionReturn {
  const { wallet, address, utxos, refresh } = useWallet();
  const [feeEstimate, setFeeEstimate] = useState(0);
  const [estimating, setEstimating] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const estimateFee = useCallback(
    async (recipient: string, amountAda: number) => {
      if (!wallet || !address) return;
      setEstimating(true);
      setError(null);
      try {
        const provider = getProvider();
        const txBuilder = new MeshTxBuilder({
          fetcher: provider,
          submitter: provider,
        });

        await txBuilder
          .txOut(recipient, [
            { unit: "lovelace", quantity: adaToLovelace(amountAda) },
          ])
          .changeAddress(address)
          .selectUtxosFrom(utxos)
          .setNetwork(NETWORK_ID === 0 ? "preprod" : "mainnet")
          .complete();

        const fee = txBuilder.calculateFee();
        setFeeEstimate(Number(fee) / 1_000_000);
      } catch {
        setFeeEstimate(0);
        setError("Could not estimate fee. Check the recipient address.");
      } finally {
        setEstimating(false);
      }
    },
    [wallet, address, utxos]
  );

  const submit = useCallback(
    async (recipient: string, amountAda: number): Promise<string | null> => {
      if (!wallet || !address) return null;
      setSubmitting(true);
      setError(null);
      try {
        const provider = getProvider();
        const txBuilder = new MeshTxBuilder({
          fetcher: provider,
          submitter: provider,
        });

        const unsignedTx = await txBuilder
          .txOut(recipient, [
            { unit: "lovelace", quantity: adaToLovelace(amountAda) },
          ])
          .changeAddress(address)
          .selectUtxosFrom(utxos)
          .setNetwork(NETWORK_ID === 0 ? "preprod" : "mainnet")
          .complete();

        const signedTx = await wallet.signTx(unsignedTx, false, true);
        const hash = await wallet.submitTx(signedTx);
        setTxHash(hash);
        setTimeout(() => {
          void refresh();
        }, 20000);
        return hash;
      } catch {
        setError("Transaction failed. Please try again.");
        return null;
      } finally {
        setSubmitting(false);
      }
    },
    [wallet, address, utxos, refresh]
  );

  const reset = useCallback(() => {
    setFeeEstimate(0);
    setTxHash(null);
    setError(null);
  }, []);

  return {
    feeEstimate,
    estimating,
    submitting,
    txHash,
    error,
    estimateFee,
    submit,
    reset,
  };
}

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { MeshWallet } from "@meshsdk/wallet";
import type { Asset } from "@meshsdk/core";
import {
  getProvider,
  NETWORK_ID,
  lovelaceToAda,
  type UTxO,
  type TransactionInfo,
} from "@/lib/mesh";

interface WalletState {
  wallet: MeshWallet | null;
  address: string | null;
  balanceAda: number;
  utxos: UTxO[];
  txHistory: TransactionInfo[];
  loading: boolean;
  error: string | null;
  restore: (mnemonic: string[]) => Promise<void>;
  refresh: () => Promise<void>;
  clearError: () => void;
}

const WalletContext = createContext<WalletState | null>(null);

export function useWallet(): WalletState {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error("useWallet must be used within WalletProvider");
  return ctx;
}

function getLovelaceBalance(assets: Asset[]): number {
  const lovelace = assets.find((a) => a.unit === "lovelace");
  return lovelace ? Number(lovelace.quantity) : 0;
}

async function fetchWalletSnapshot(wallet: MeshWallet) {
  const address = await wallet.getChangeAddress();
  const provider = getProvider();
  const [balance, utxos, txHistory] = await Promise.all([
    wallet.getBalance(),
    provider.fetchAddressUTxOs(address),
    provider.fetchAddressTxs(address, { count: 10, order: "desc" }),
  ]);
  return { address, balance, utxos, txHistory };
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [wallet, setWallet] = useState<MeshWallet | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balanceAda, setBalanceAda] = useState(0);
  const [utxos, setUtxos] = useState<UTxO[]>([]);
  const [txHistory, setTxHistory] = useState<TransactionInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!wallet) return;
    try {
      const snapshot = await fetchWalletSnapshot(wallet);
      setAddress(snapshot.address);
      setBalanceAda(lovelaceToAda(getLovelaceBalance(snapshot.balance)));
      setUtxos(snapshot.utxos);
      setTxHistory(snapshot.txHistory);
    } catch {
      setError("Failed to refresh wallet data");
    }
  }, [wallet]);

  const restore = useCallback(async (mnemonic: string[]) => {
    setLoading(true);
    setError(null);
    try {
      const provider = getProvider();
      const restoredWallet = new MeshWallet({
        networkId: NETWORK_ID,
        fetcher: provider,
        submitter: provider,
        key: {
          type: "mnemonic",
          words: mnemonic,
        },
      });
      await restoredWallet.init();

      const snapshot = await fetchWalletSnapshot(restoredWallet);

      setWallet(restoredWallet);
      setAddress(snapshot.address);
      setBalanceAda(lovelaceToAda(getLovelaceBalance(snapshot.balance)));
      setUtxos(snapshot.utxos);
      setTxHistory(snapshot.txHistory);
    } catch {
      setError("Could not restore wallet. Check your seed phrase and API key.");
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <WalletContext.Provider
      value={{
        wallet,
        address,
        balanceAda,
        utxos,
        txHistory,
        loading,
        error,
        restore,
        refresh,
        clearError,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

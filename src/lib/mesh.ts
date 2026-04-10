import { BlockfrostProvider } from "@meshsdk/core";
import type { UTxO, TransactionInfo } from "@meshsdk/core";

const API_KEY = import.meta.env.VITE_BLOCKFROST_API_KEY as string;

let providerInstance: BlockfrostProvider | null = null;

export function getProvider(): BlockfrostProvider {
  if (!API_KEY) {
    throw new Error("VITE_BLOCKFROST_API_KEY is not set in .env.local");
  }
  if (!providerInstance) {
    providerInstance = new BlockfrostProvider(API_KEY);
  }
  return providerInstance;
}

export { type UTxO, type TransactionInfo };

export const NETWORK_ID = 0;

export function lovelaceToAda(lovelace: string | number): number {
  return Number(lovelace) / 1_000_000;
}

export function adaToLovelace(ada: number): string {
  return String(Math.floor(ada * 1_000_000));
}

export function truncateMiddle(str: string, start = 8, end = 6): string {
  if (str.length <= start + end) return str;
  return `${str.slice(0, start)}...${str.slice(-end)}`;
}

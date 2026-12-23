import { CHAINS, type ChainConfig } from "./chains";

export interface TxResult {
  chain: ChainConfig;
  hash: string;
  from: string;
  to: string | null;
  contractAddress: string | null;
  isDeploy: boolean;
  blockNumber: number | null;
  timestamp: number | null;
  gasUsed: string | null;
  status: "success" | "failed" | "pending";
  valueEth: string;
}

interface RpcTx {
  hash: string; from: string; to: string | null; input: string;
  blockNumber: string | null; value: string;
}
interface RpcReceipt {
  contractAddress: string | null; gasUsed: string; status: string; blockNumber: string;
}
interface RpcBlock { timestamp: string; }
interface RpcResponse<T> { result?: T | null; error?: { message: string }; }

export const HASH_RE = /^0x[0-9a-fA-F]{64}$/;

async function rpc<T>(url: string, method: string, params: unknown[]): Promise<T | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as RpcResponse<T>;
    return data.result ?? null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function rpcWithFallback<T>(chain: ChainConfig, method: string, params: unknown[]): Promise<T | null> {
  const first = await rpc<T>(chain.rpc, method, params);
  if (first !== null) return first;
  return rpc<T>(chain.rpcFallback, method, params);
}

export async function fetchTx(chain: ChainConfig, hash: string): Promise<TxResult | null> {
  const tx = await rpcWithFallback<RpcTx>(chain, "eth_getTransactionByHash", [hash]);
  if (!tx) return null;
  const receipt = await rpcWithFallback<RpcReceipt>(chain, "eth_getTransactionReceipt", [hash]);
  let timestamp: number | null = null;
  const blockHex = tx.blockNumber ?? receipt?.blockNumber ?? null;
  if (blockHex) {
    const block = await rpcWithFallback<RpcBlock>(chain, "eth_getBlockByNumber", [blockHex, false]);
    if (block) timestamp = parseInt(block.timestamp, 16);
  }
  const contractAddress = receipt?.contractAddress ?? null;
  const isDeploy = tx.to === null || contractAddress !== null;
  const wei = BigInt(tx.value || "0x0");
  const valueEth = (Number(wei) / 1e18).toString();
  return {
    chain, hash: tx.hash, from: tx.from, to: tx.to, contractAddress, isDeploy,
    blockNumber: blockHex ? parseInt(blockHex, 16) : null,
    timestamp,
    gasUsed: receipt ? BigInt(receipt.gasUsed).toString() : null,
    status: !receipt ? "pending" : receipt.status === "0x1" ? "success" : "failed",
    valueEth,
  };
}

/** If a tx is not on the selected chain, check the others and suggest the right one. */
export async function findOnOtherChains(hash: string, excludeSlug: string): Promise<ChainConfig | null> {
  const others = CHAINS.filter((c) => c.slug !== excludeSlug);
  const results = await Promise.all(
    others.map(async (c) => {
      const tx = await rpcWithFallback<RpcTx>(c, "eth_getTransactionByHash", [hash]);
      return tx ? c : null;
    })
  );
  return results.find((r) => r !== null) ?? null;
}

export function shortHash(h: string): string {
  return h.length > 14 ? `${h.slice(0, 6)}…${h.slice(-4)}` : h;
}
export function shortAddr(a: string): string {
  return a.length > 14 ? `${a.slice(0, 8)}…${a.slice(-6)}` : a;
}

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CHAINS } from "@/lib/chains";

// [VERIFY] swap in a real example tx you like
const EXAMPLE = { chain: "base-sepolia", hash: "0x0000000000000000000000000000000000000000000000000000000000000000" };

export default function ReceiptForm() {
  const router = useRouter();
  const [hash, setHash] = useState("");
  const [chain, setChain] = useState(CHAINS[0].slug);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const h = hash.trim();
    if (!/^0x[0-9a-fA-F]{64}$/.test(h)) {
      setError("That doesn't look like a transaction hash (0x + 64 hex characters).");
      return;
    }
    router.push(`/r/${chain}/${h}`);
  }

  return (
    <form onSubmit={submit} className="w-full max-w-xl space-y-3">
      <input
        value={hash}
        onChange={(e) => setHash(e.target.value)}
        placeholder="0x… transaction hash"
        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-3 font-mono text-sm outline-none focus:border-emerald-400"
        autoCapitalize="off" autoCorrect="off" spellCheck={false}
      />
      <div className="flex gap-3">
        <select value={chain} onChange={(e) => setChain(e.target.value)}
          className="flex-1 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-3 text-sm outline-none focus:border-emerald-400">
          {CHAINS.map((c) => (
            <option key={c.slug} value={c.slug}>{c.name} ({c.chainId})</option>
          ))}
        </select>
        <button type="submit" className="rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-black hover:bg-emerald-300">
          Generate Receipt
        </button>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
      <button type="button" className="text-sm text-zinc-400 underline"
        onClick={() => { setChain(EXAMPLE.chain); setHash(EXAMPLE.hash); }}>
        Load example
      </button>
    </form>
  );
}

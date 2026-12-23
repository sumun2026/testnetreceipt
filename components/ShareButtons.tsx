"use client";
import { useState } from "react";

export default function ShareButtons({ chain, hash }: { chain: string; hash: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    const url = `${window.location.origin}/r/${chain}/${hash}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = url; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`/api/card?chain=${chain}&hash=${hash}`} download={`receipt-${hash.slice(0, 10)}.png`}
        className="rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-black hover:bg-emerald-300">
        Download PNG
      </a>
      <button onClick={copy} className="rounded-xl border border-zinc-600 px-5 py-3 font-semibold hover:border-zinc-400">
        {copied ? "Copied!" : "Copy share link"}
      </button>
    </div>
  );
}

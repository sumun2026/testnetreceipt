import ReceiptForm from "@/components/ReceiptForm";
import { CHAINS } from "@/lib/chains";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="mb-3 rounded-full border border-emerald-400/40 px-3 py-1 text-xs font-semibold text-emerald-300">
        FREE · NO SIGN-UP · NO WALLET
      </div>
      <h1 className="text-4xl font-bold sm:text-5xl">Testnet<span className="text-emerald-400">Receipt</span></h1>
      <p className="mt-3 max-w-md text-zinc-400">
        Paste a transaction hash — mainnet or testnet. Get a clean, shareable receipt card for your airdrop proof, deploy announcement, or build-in-public post.
      </p>
      <div className="mt-8 flex w-full justify-center"><ReceiptForm /></div>
      <p className="mt-10 text-xs text-zinc-500">
        Supported: {CHAINS.map((c) => c.name).join(" · ")}
      </p>
    </main>
  );
}

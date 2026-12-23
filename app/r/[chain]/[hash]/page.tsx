import type { Metadata } from "next";
import Link from "next/link";
import { getChain } from "@/lib/chains";
import { fetchTx, findOnOtherChains, shortAddr, HASH_RE } from "@/lib/tx";
import ShareButtons from "@/components/ShareButtons";

export const revalidate = 3600;

interface Props { params: { chain: string; hash: string } }

export function generateMetadata({ params }: Props): Metadata {
  const chain = getChain(params.chain);
  const title = `Testnet receipt — ${chain?.name ?? params.chain}`;
  return {
    title,
    description: `Transaction ${params.hash} on ${chain?.name ?? params.chain}`,
    openGraph: {
      title,
      images: [{ url: `/api/card?chain=${params.chain}&hash=${params.hash}`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, images: [`/api/card?chain=${params.chain}&hash=${params.hash}`] },
  };
}

function Row({ label, value, mono = true }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-zinc-800 py-3 last:border-0">
      <span className="text-sm text-zinc-500">{label}</span>
      <span className={`break-all text-right text-sm ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

export default async function ReceiptPage({ params }: Props) {
  const chain = getChain(params.chain);
  if (!chain || !HASH_RE.test(params.hash)) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Invalid receipt link</h1>
        <p className="mt-2 text-zinc-400">The chain or transaction hash in this link is not valid.</p>
        <Link href="/" className="mt-6 inline-block rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-black">Make a receipt</Link>
      </main>
    );
  }

  const tx = await fetchTx(chain, params.hash);
  if (!tx) {
    const other = await findOnOtherChains(params.hash, chain.slug);
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Transaction not found on {chain.name}</h1>
        <p className="mt-2 break-all font-mono text-sm text-zinc-400">{params.hash}</p>
        {other ? (
          <>
            <p className="mt-4 text-emerald-300">Found it — this tx is on {other.name}.</p>
            <Link href={`/r/${other.slug}/${params.hash}`} className="mt-4 inline-block rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-black">
              View {other.name} receipt
            </Link>
          </>
        ) : (
          <p className="mt-4 text-zinc-400">It may still be pending, on a chain we do not support yet, or the hash has a typo. Double-check and try again in a minute.</p>
        )}
        <div className="mt-6"><Link href="/" className="text-sm text-zinc-400 underline">← New receipt</Link></div>
      </main>
    );
  }

  const when = tx.timestamp ? new Date(tx.timestamp * 1000).toUTCString() : "Pending";
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-12">
      <Link href="/" className="text-sm text-zinc-400 underline">← TestnetReceipt</Link>
      <div className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">{chain.name}</span>
          {tx.isDeploy && <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300">CONTRACT DEPLOY</span>}
          <span className={`rounded-full px-3 py-1 text-xs font-bold ${tx.status === "success" ? "bg-emerald-400/15 text-emerald-300" : tx.status === "failed" ? "bg-red-400/15 text-red-300" : "bg-zinc-700 text-zinc-300"}`}>
            {tx.status.toUpperCase()}
          </span>
        </div>
        {tx.contractAddress && (
          <div className="mt-5 rounded-2xl border border-amber-400/30 bg-amber-400/5 p-4">
            <div className="text-xs font-bold text-amber-300">DEPLOYED CONTRACT</div>
            <div className="mt-1 break-all font-mono text-sm">{tx.contractAddress}</div>
          </div>
        )}
        <div className="mt-4">
          <Row label="Tx hash" value={tx.hash} />
          <Row label="From" value={tx.from} />
          <Row label="To" value={tx.to ?? "— (contract creation)"} />
          <Row label="Value" value={`${tx.valueEth} ${chain.nativeSymbol}`} />
          <Row label="Block" value={tx.blockNumber?.toLocaleString() ?? "Pending"} />
          <Row label="Timestamp (UTC)" value={when} mono={false} />
          <Row label="Gas used" value={tx.gasUsed ? Number(tx.gasUsed).toLocaleString() : "—"} />
        </div>
        <a href={`${chain.explorer}/tx/${tx.hash}`} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-emerald-300 underline">
          View on explorer ({shortAddr(tx.hash)})
        </a>
      </div>
      <div className="mt-6"><ShareButtons chain={chain.slug} hash={tx.hash} /></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/api/card?chain=${chain.slug}&hash=${tx.hash}`} alt="Receipt card preview" className="mt-8 w-full rounded-2xl border border-zinc-800" />
    </main>
  );
}

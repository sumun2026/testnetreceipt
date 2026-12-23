import { ImageResponse } from "next/og";
import { getChain } from "@/lib/chains";
import { fetchTx, shortHash, shortAddr, HASH_RE } from "@/lib/tx";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const chain = getChain(searchParams.get("chain") ?? "");
  const hash = searchParams.get("hash") ?? "";
  if (!chain || !HASH_RE.test(hash)) {
    return new Response("Invalid chain or hash", { status: 400 });
  }
  const tx = await fetchTx(chain, hash);
  if (!tx) return new Response("Transaction not found", { status: 404 });

  const when = tx.timestamp ? new Date(tx.timestamp * 1000).toUTCString().replace(" GMT", " UTC") : "Pending";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0f", color: "#f4f4f5", padding: 56, fontFamily: "monospace" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div style={{ display: "flex", background: "rgba(52,211,153,0.15)", color: "#6ee7b7", padding: "8px 20px", borderRadius: 999, fontSize: 28, fontWeight: 700 }}>{chain.name}</div>
            {tx.isDeploy && (
              <div style={{ display: "flex", background: "rgba(251,191,36,0.15)", color: "#fcd34d", padding: "8px 20px", borderRadius: 999, fontSize: 28, fontWeight: 700 }}>CONTRACT DEPLOY</div>
            )}
            <div style={{ display: "flex", color: tx.status === "success" ? "#6ee7b7" : "#fca5a5", fontSize: 28, fontWeight: 700 }}>{tx.status.toUpperCase()}</div>
          </div>
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, marginTop: 36 }}>Testnet Receipt</div>
          <div style={{ display: "flex", fontSize: 36, color: "#a1a1aa", marginTop: 12 }}>{shortHash(tx.hash)}</div>
          {tx.contractAddress && (
            <div style={{ display: "flex", flexDirection: "column", marginTop: 28 }}>
              <div style={{ display: "flex", fontSize: 24, color: "#fcd34d", fontWeight: 700 }}>DEPLOYED CONTRACT</div>
              <div style={{ display: "flex", fontSize: 32, marginTop: 6 }}>{shortAddr(tx.contractAddress)}</div>
            </div>
          )}
          <div style={{ display: "flex", gap: 64, marginTop: 36, fontSize: 30 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", color: "#71717a", fontSize: 24 }}>BLOCK</div>
              <div style={{ display: "flex" }}>{tx.blockNumber?.toLocaleString() ?? "Pending"}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", color: "#71717a", fontSize: 24 }}>GAS USED</div>
              <div style={{ display: "flex" }}>{tx.gasUsed ? Number(tx.gasUsed).toLocaleString() : "—"}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", color: "#71717a", fontSize: 24 }}>FROM</div>
              <div style={{ display: "flex" }}>{shortAddr(tx.from)}</div>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#a1a1aa", marginTop: 28 }}>{when}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "2px dashed #3f3f46", paddingTop: 28 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#6ee7b7" }}>testnetreceipt.vercel.app</div>
          <div style={{ display: "flex", fontSize: 26, color: "#71717a" }}>Make yours free →</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" } }
  );
}

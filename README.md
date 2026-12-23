# TestnetReceipt

Paste a testnet transaction hash + pick a chain → get a clean, shareable receipt
card (1200×630 PNG) and a permanent page at `/r/[chain]/[hash]`.
No database, no API keys, no paid services. Server-side public-RPC fetches only.

Live: https://testnetreceipt.vercel.app

## Run locally

```bash
npm install
npm run dev
```

## Deploy free on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sumun2026/testnetreceipt)

No environment variables needed.

## Preloaded chains (public RPCs — verify before relying on them)

| Chain | Chain ID | Public RPC | Fallback RPC | Explorer |
|---|---|---|---|---|
| GIWA Sepolia | 91342 | https://sepolia-rpc.giwa.io | https://sepolia-rpc-flashblocks.giwa.io | https://sepolia-explorer.giwa.io |
| Arbitrum Sepolia | 421614 | https://sepolia-rollup.arbitrum.io/rpc | https://arbitrum-sepolia-rpc.publicnode.com | https://sepolia.arbiscan.io |
| Base Sepolia | 84532 | https://sepolia.base.org | https://base-sepolia-rpc.publicnode.com | https://sepolia.basescan.org |
| Optimism Sepolia | 11155420 | https://sepolia.optimism.io | https://optimism-sepolia-rpc.publicnode.com | https://sepolia-optimism.etherscan.io |
| Polygon Amoy | 80002 | https://rpc-amoy.polygon.technology | https://polygon-amoy-bor-rpc.publicnode.com | https://amoy.polygonscan.com |
| BSC Testnet | 97 | https://data-seed-prebsc-1-s1.binance.org:8545 | https://data-seed-prebsc-2-s1.binance.org:8545 | https://testnet.bscscan.com |
| Sepolia | 11155111 | https://ethereum-sepolia-rpc.publicnode.com | https://rpc.sepolia.org | https://sepolia.etherscan.io |

GIWA endpoints are marked [VERIFY] in `lib/chains.ts`.
Swap to a keyed RPC if rate-limited — edit `lib/chains.ts` only.

## Features

- Contract-deploy detection with deployed address shown prominently
- Wrong-chain auto-detect: if the tx isn't on the selected chain, the other
  supported chains are checked and the right one is suggested
- OG/Twitter card image per receipt, Download PNG, Copy share link (mobile-safe)
- Friendly errors for malformed hash, tx not found, RPC timeout (8s)

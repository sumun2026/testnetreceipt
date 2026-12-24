// Public RPC endpoints, no API key required.
// Swap to a keyed RPC if rate-limited.
export interface ChainConfig {
  slug: string;
  name: string;
  chainId: number;
  rpc: string;
  rpcFallback: string;
  explorer: string;
  nativeSymbol: string;
}

export const CHAINS: ChainConfig[] = [
  { slug: "bsc", name: "BNB Smart Chain", chainId: 56, rpc: "https://bsc-dataseed.binance.org", rpcFallback: "https://bsc-rpc.publicnode.com", explorer: "https://bscscan.com", nativeSymbol: "BNB" },
  { slug: "ethereum", name: "Ethereum", chainId: 1, rpc: "https://ethereum-rpc.publicnode.com", rpcFallback: "https://eth.llamarpc.com", explorer: "https://etherscan.io", nativeSymbol: "ETH" },
  { slug: "base", name: "Base", chainId: 8453, rpc: "https://mainnet.base.org", rpcFallback: "https://base-rpc.publicnode.com", explorer: "https://basescan.org", nativeSymbol: "ETH" },
  { slug: "arbitrum", name: "Arbitrum One", chainId: 42161, rpc: "https://arb1.arbitrum.io/rpc", rpcFallback: "https://arbitrum-one-rpc.publicnode.com", explorer: "https://arbiscan.io", nativeSymbol: "ETH" },
  { slug: "optimism", name: "Optimism", chainId: 10, rpc: "https://mainnet.optimism.io", rpcFallback: "https://optimism-rpc.publicnode.com", explorer: "https://optimistic.etherscan.io", nativeSymbol: "ETH" },
  { slug: "polygon", name: "Polygon", chainId: 137, rpc: "https://polygon-rpc.com", rpcFallback: "https://polygon-bor-rpc.publicnode.com", explorer: "https://polygonscan.com", nativeSymbol: "POL" },
  { slug: "giwa-sepolia", name: "GIWA Sepolia", chainId: 91342, rpc: "https://sepolia-rpc.giwa.io", rpcFallback: "https://sepolia-rpc-flashblocks.giwa.io", explorer: "https://sepolia-explorer.giwa.io", nativeSymbol: "ETH" }, // [VERIFY] GIWA endpoints
  { slug: "arbitrum-sepolia", name: "Arbitrum Sepolia", chainId: 421614, rpc: "https://sepolia-rollup.arbitrum.io/rpc", rpcFallback: "https://arbitrum-sepolia-rpc.publicnode.com", explorer: "https://sepolia.arbiscan.io", nativeSymbol: "ETH" },
  { slug: "base-sepolia", name: "Base Sepolia", chainId: 84532, rpc: "https://sepolia.base.org", rpcFallback: "https://base-sepolia-rpc.publicnode.com", explorer: "https://sepolia.basescan.org", nativeSymbol: "ETH" },
  { slug: "optimism-sepolia", name: "Optimism Sepolia", chainId: 11155420, rpc: "https://sepolia.optimism.io", rpcFallback: "https://optimism-sepolia-rpc.publicnode.com", explorer: "https://sepolia-optimism.etherscan.io", nativeSymbol: "ETH" },
  { slug: "polygon-amoy", name: "Polygon Amoy", chainId: 80002, rpc: "https://rpc-amoy.polygon.technology", rpcFallback: "https://polygon-amoy-bor-rpc.publicnode.com", explorer: "https://amoy.polygonscan.com", nativeSymbol: "POL" },
  { slug: "bsc-testnet", name: "BSC Testnet", chainId: 97, rpc: "https://data-seed-prebsc-1-s1.binance.org:8545", rpcFallback: "https://data-seed-prebsc-2-s1.binance.org:8545", explorer: "https://testnet.bscscan.com", nativeSymbol: "tBNB" },
  { slug: "sepolia", name: "Sepolia", chainId: 11155111, rpc: "https://ethereum-sepolia-rpc.publicnode.com", rpcFallback: "https://rpc.sepolia.org", explorer: "https://sepolia.etherscan.io", nativeSymbol: "ETH" },
];

export function getChain(slug: string): ChainConfig | undefined {
  return CHAINS.find((c) => c.slug === slug);
}

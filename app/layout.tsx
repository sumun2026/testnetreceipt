import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TestnetReceipt — shareable testnet tx receipts",
  description: "Paste a testnet transaction hash, get a clean shareable receipt card.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}

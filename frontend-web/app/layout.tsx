
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ResponsiveContainer from "@/components/layout/ResponsiveContainer";
import { Providers } from "../lib/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kryptex P2P",
  description: "Peer-to-Peer Crypto Trading",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <ResponsiveContainer>
            <main className="flex-1 pb-24">
              {children}
            </main>
          </ResponsiveContainer>
        </Providers>
      </body>
    </html>
  );
}

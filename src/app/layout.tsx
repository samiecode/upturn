import type { Metadata } from "next";
import "./globals.css";
import WagmiProvider from "./root-provider";
import {headers} from "next/headers";


export const metadata: Metadata = {
	title: "Upturn App",
	description: "Upturn App",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersData = await headers();
  const cookies = headersData.get("cookie");

  return (
    <html lang="en">
      <body
        className="antialiased"
      >
        <WagmiProvider cookies={cookies}>{children}</WagmiProvider>
      </body>
    </html>
  );
}

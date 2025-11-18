"use client";

import {wagmiAdapter, projectId, networks} from "./wagmi.config";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {createAppKit} from "@reown/appkit/react";
import {type ReactNode} from "react";
import {
    cookieToInitialState,
    WagmiProvider as BaseWagmiProvider,
    type Config,
} from "wagmi";

// Set up queryClient
const queryClient = new QueryClient();

// Set up metadata
const metadata = {
    name: "upturn",
    description: "upturn app",
    url: "https://github.com/0xonerb/next-reown-appkit-ssr",
    icons: ["https://avatars.githubusercontent.com/u/179229932"],
};

// Create the modal
export const modal = createAppKit({
    adapters: [wagmiAdapter],
    projectId,
    networks,
    metadata,
    themeMode: "light",
    features: {
        analytics: true,
    },
    themeVariables: {
        "--w3m-accent": "#000000",
    },
});

export default function WagmiProvider({
    children,
    cookies,
}: {
    children: ReactNode;
    cookies: string | null;
}) {
    const initialState = cookieToInitialState(
        wagmiAdapter.wagmiConfig as Config,
        cookies
    );

    return (
        <BaseWagmiProvider
            config={wagmiAdapter.wagmiConfig as Config}
            initialState={initialState}
        >
            <QueryClientProvider client={queryClient}>
                {children}
            </QueryClientProvider>
        </BaseWagmiProvider>
    );
}

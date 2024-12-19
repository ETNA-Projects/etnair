"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReduxProvider from "@/redux/ReduxProvider";
import AuthSync from "@/components/AuthSync/AuthSync";
import { useState } from "react";

export default function AppProviders({ children }: { children: React.ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <ReduxProvider>
                <AuthSync />
                {children}
            </ReduxProvider>
        </QueryClientProvider>
    );
}
"use client"

import { AuthUIProvider } from "@daveyplate/better-auth-ui"
import Link from "next/link"
import { useRouter } from "next/navigation"
import type { ReactNode } from "react"

import { authClient } from "@/lib/auth-client"
import { ThemeProvider } from "./theme-provider"
import { Toaster } from "./ui/sonner"

export function Providers({ children }: { children: ReactNode }) {
    const router = useRouter()

    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <AuthUIProvider
                authClient={authClient}
                navigate={router.push}
                replace={router.replace}
                onSessionChange={() => router.refresh()}
                social={{
                    providers: ["google"]
                }}
                account={{
                    basePath: "/account",
                    fields: ["name"]
                }}
                Link={Link}
                redirectTo="/dashboard"
            >
                {children}
            </AuthUIProvider>
            <Toaster />
        </ThemeProvider>
    )
}
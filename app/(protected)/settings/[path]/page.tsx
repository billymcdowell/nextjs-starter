"use client"

import { usePathname, useRouter } from "next/navigation"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AccountSettingsCards, SecuritySettingsCards } from "@daveyplate/better-auth-ui"

type SettingsPath = "account" | "billing" | "security"

export default function SettingsPage() {
    const router = useRouter()
    const pathname = usePathname()

    const lastSegment = pathname.split("/").filter(Boolean).pop() ?? "account"
    const currentTab: SettingsPath =
        lastSegment === "billing" || lastSegment === "security"
            ? lastSegment
            : "account"

    const handleTabChange = (value: string) => {
        const tab = value as SettingsPath
        router.push(`/settings/${tab}`)
    }

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-bold">Settings</h1>
            <Tabs value={currentTab} onValueChange={handleTabChange} orientation="vertical" className="flex flex-col md:flex-row gap-4">
                <TabsList className="w-full md:w-48 block">
                    <TabsTrigger className="pt-8 pb-8" value="account">Account</TabsTrigger>
                    <TabsTrigger className="pt-8 pb-8" value="billing">Billing</TabsTrigger>
                    <TabsTrigger className="pt-8 pb-8" value="security">Security</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                    <AccountSettingsCards />
                </TabsContent>
                <TabsContent value="billing">Billing Settings</TabsContent>
                <TabsContent value="security">
                    <SecuritySettingsCards />
                </TabsContent>
            </Tabs>
        </div>
    )
}
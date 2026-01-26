import { Button } from "@/components/ui/button"
import { AccountView, AuthLoading } from "@daveyplate/better-auth-ui"
import { accountViewPaths } from "@daveyplate/better-auth-ui/server"
import { ArrowLeftIcon } from "@phosphor-icons/react"
import Link from "next/link"

export const dynamicParams = false

export function generateStaticParams() {
    return Object.values(accountViewPaths).map((path) => ({ path }))
}

export default async function AccountPage({ params }: { params: Promise<{ path: string }> }) {
    const { path } = await params

    return (<AccountView path={path} /> )
}
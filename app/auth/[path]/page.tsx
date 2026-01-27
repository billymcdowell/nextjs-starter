import { AuthView } from "@daveyplate/better-auth-ui"
import { authViewPaths } from "@daveyplate/better-auth-ui/server"
import { Button } from "@/components/ui/button"
import { ArrowLeftIcon } from "@phosphor-icons/react"
import Link from "next/link"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"

export const dynamicParams = false

export function generateStaticParams() {
    return Object.values(authViewPaths).map((path) => ({ path }))
}

export default async function AuthPage({ params }: { params: Promise<{ path: string }> }) {
    const { path } = await params

    if (path === "sign-out") {
        await auth.api.signOut({
            headers: await headers()
        })
        return redirect("/auth/sign-in")
    }

    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (session?.user) {
        return redirect("/dashboard")
    }

    return (
        <main className="flex grow flex-col items-center md:justify-center self-center p-4 md:p-6 w-full h-screen">
            <Link href="/" className="absolute top-6 left-8">
                <Button
                    variant="outline"
                    className="hover:bg-secondary hover:text-secondary-foreground"
                    size="sm"
                >
                    Back
                </Button>
            </Link>
            <AuthView path={path} />
        </main>
    )
}
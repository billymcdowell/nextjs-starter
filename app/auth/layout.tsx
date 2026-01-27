import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header";
import { AuthLoading, RedirectToSignIn, SignedIn, SignedOut } from "@daveyplate/better-auth-ui";
import { Spinner } from "@/components/ui/spinner";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {

    const session = await auth.api.getSession({
        headers: await headers()
    })
    if (session) {
        return redirect("/dashboard")
    }

    return (
        <>
            <AuthLoading>
                <div className="flex flex-col items-center justify-center h-screen">
                    <Spinner className="size-10" />
                </div>
            </AuthLoading>
            <SignedOut>
                {children}
            </SignedOut>
        </>
    );
}   
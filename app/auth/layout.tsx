import { AuthLoading, SignedOut } from "@daveyplate/better-auth-ui";
import { Spinner } from "@/components/ui/spinner";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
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
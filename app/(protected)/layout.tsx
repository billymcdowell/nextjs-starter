import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { AppHeader } from "@/components/app-header";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }>
            <AppSidebar />
            <div className="flex flex-col h-screen w-full">
                <AppHeader />
                <main className="flex-1 max-w-5xl mx-auto p-4 w-full">
                    {children}
                </main>
            </div>
        </SidebarProvider>
    );
}   
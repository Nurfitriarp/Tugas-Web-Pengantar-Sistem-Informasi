import AuthGuard from "@/components/auth-guard"
import { MainHeader } from "@/components/layout/main-header"
import { MainSidebar } from "@/components/layout/main-sidebar"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <SidebarProvider>
        <div className="min-h-screen bg-background text-foreground">
            <MainSidebar />
            <SidebarInset className="flex flex-col">
                <MainHeader />
                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                  {children}
                </main>
            </SidebarInset>
        </div>
      </SidebarProvider>
    </AuthGuard>
  )
}

import { AppSidebar } from "@/components/app-sidebar"

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import AuthProvider from "@/components/auth-provider"

export default function AdminLayout({ children }: { children: React.ReactNode   }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      
        {children}
    </SidebarProvider>
  )
}

import type React from "react"
import { AppLayout } from "@/components/dashboard/app-layout"
import { Backend } from "@/backend"
import { cookies } from "next/headers"

export const dynamic = "force-dynamic"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await Backend.auth.getUser()
  const notifications = await Backend.notifications.list()

  const cookieStore = await cookies()
  const sidebarState = cookieStore.get("sidebar:state")
  const defaultOpen = sidebarState ? sidebarState.value === "true" : true

  return <AppLayout user={user} notifications={notifications} defaultOpen={defaultOpen}>{children}</AppLayout>
}

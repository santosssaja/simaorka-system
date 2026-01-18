"use client"

import type React from "react"
import { AppShell } from "@/components/layout/AppShell"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    // TODO: Add permission check for superadmin/campus_admin role
    return <>{children}</>
}

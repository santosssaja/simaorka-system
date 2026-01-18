"use client"

import { use } from "react"
import { notFound, redirect } from "next/navigation"
import { AppShell } from "@/components/layout/AppShell"
import { useOrganization, useMe } from "@/data/queries"

interface OrgLayoutProps {
    children: React.ReactNode
    params: Promise<{ orgId: string }>
}

export default function OrgLayout({ children, params }: OrgLayoutProps) {
    const { orgId } = use(params)

    // The layout wraps AppShell which provides sidebar
    // OrgId context is handled by URL params
    return <>{children}</>
}

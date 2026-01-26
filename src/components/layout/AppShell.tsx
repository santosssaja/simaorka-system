"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Sidebar } from "./Sidebar"
import { MobileBottomNav } from "./MobileBottomNav"

import { useMe, useNotifications } from "@/data/queries"

interface AppShellProps {
    children: React.ReactNode
    user?: { id: string; full_name?: string; email?: string; avatar_url?: string; role?: string } | null
    notifications?: { id: string; is_read: boolean }[]
    defaultSidebarOpen?: boolean
}

export function AppShell({ children, user: propUser, notifications: propNotifications = [], defaultSidebarOpen = false }: AppShellProps) {
    const [sidebarOpen, setSidebarOpen] = useState(defaultSidebarOpen)

    // Fetch data if not provided via props (client-side fallback)
    const { data: fetchedUser, isLoading: isUserLoading } = useMe()
    const { data: fetchedNotifications = [] } = useNotifications()

    // Prioritize props, but fall back to fetched data
    // Important: if propUser is explicitly null (logged out), we shouldn't use fetchedUser? 
    // Actually propUser is usually undefined if not passed.
    const user = propUser !== undefined ? propUser : fetchedUser
    const notifications = propNotifications.length > 0 ? propNotifications : fetchedNotifications

    // Persist sidebar state to cookie
    useEffect(() => {
        document.cookie = `sidebar:state=${sidebarOpen}; path=/; max-age=31536000`
    }, [sidebarOpen])

    const unreadCount = notifications.filter((n) => !n.is_read).length

    return (
        <div className="min-h-screen bg-background">
            {/* Sidebar - Desktop */}
            <Sidebar
                isOpen={sidebarOpen}
                setIsOpen={setSidebarOpen}
                user={user}
                unreadCount={unreadCount}
                className="hidden md:flex"
            />

            {/* Main Content */}
            <main
                className={cn(
                    "transition-all duration-300 min-h-screen pb-20 md:pb-0",
                    sidebarOpen ? "md:ml-64" : "md:ml-20"
                )}
            >
                {children}
            </main>

            {/* Mobile Bottom Nav */}
            <MobileBottomNav className="md:hidden" unreadCount={unreadCount} />
        </div>
    )
}

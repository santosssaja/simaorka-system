"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { TopNav } from "@/components/layout/TopNav"
import { useNotifications, useMarkNotificationRead, useMarkAllNotificationsRead } from "@/data/queries"
import type { Notification } from "@/data/provider/types"
import {
    Bell,
    Check,
    CheckCheck,
    Megaphone,
    Calendar,
    UserPlus,
    DollarSign,
    Vote,
    Settings,
    Loader2
} from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import Link from "next/link"

const typeIcons: Record<string, typeof Bell> = {
    announcement: Megaphone,
    event: Calendar,
    org_application: UserPlus,
    finance: DollarSign,
    vote: Vote,
    system: Settings,
    member: UserPlus,
}

const typeColors: Record<string, string> = {
    announcement: "text-blue-500 bg-blue-500/10",
    event: "text-purple-500 bg-purple-500/10",
    org_application: "text-green-500 bg-green-500/10",
    finance: "text-amber-500 bg-amber-500/10",
    vote: "text-pink-500 bg-pink-500/10",
    system: "text-slate-500 bg-slate-500/10",
    member: "text-cyan-500 bg-cyan-500/10",
}

export default function NotificationsPage() {
    const { data: notifications = [], isLoading } = useNotifications()
    const markReadMutation = useMarkNotificationRead()
    const markAllReadMutation = useMarkAllNotificationsRead()
    const [filter, setFilter] = useState<"all" | "unread">("all")

    const unreadCount = notifications.filter((n) => !n.is_read).length
    const filteredNotifications = filter === "unread"
        ? notifications.filter((n) => !n.is_read)
        : notifications

    const handleMarkAsRead = (id: string) => {
        markReadMutation.mutate(id)
    }

    const handleMarkAllAsRead = () => {
        markAllReadMutation.mutate()
    }

    return (
        <div className="min-h-screen bg-background">
            <TopNav />

            <div className="container max-w-3xl mx-auto py-8 px-4">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Bell className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Notifikasi</h1>
                            <p className="text-muted-foreground">
                                {unreadCount > 0
                                    ? `${unreadCount} notifikasi belum dibaca`
                                    : "Semua notifikasi sudah dibaca"
                                }
                            </p>
                        </div>
                    </div>
                    {unreadCount > 0 && (
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleMarkAllAsRead}
                            disabled={markAllReadMutation.isPending}
                        >
                            {markAllReadMutation.isPending ? (
                                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            ) : (
                                <CheckCheck className="h-4 w-4 mr-2" />
                            )}
                            Tandai Semua Dibaca
                        </Button>
                    )}
                </div>

                {/* Filter */}
                <div className="flex gap-2 mb-6">
                    <Button
                        variant={filter === "all" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter("all")}
                    >
                        Semua ({notifications.length})
                    </Button>
                    <Button
                        variant={filter === "unread" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setFilter("unread")}
                    >
                        Belum Dibaca ({unreadCount})
                    </Button>
                </div>

                {/* Loading State */}
                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                ) : filteredNotifications.length === 0 ? (
                    <Card className="p-12 text-center">
                        <Bell className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Tidak Ada Notifikasi</h3>
                        <p className="text-muted-foreground">
                            {filter === "unread"
                                ? "Semua notifikasi sudah dibaca."
                                : "Belum ada notifikasi untuk ditampilkan."}
                        </p>
                    </Card>
                ) : (
                    <div className="space-y-3">
                        {filteredNotifications.map((notif: Notification) => {
                            const IconComponent = typeIcons[notif.type] || Bell
                            const colorClass = typeColors[notif.type] || typeColors.system

                            return (
                                <Card
                                    key={notif.id}
                                    className={`transition-all hover:shadow-md ${!notif.is_read ? "border-primary/50 bg-primary/5" : ""
                                        }`}
                                >
                                    <CardContent className="p-4">
                                        <div className="flex gap-4">
                                            <div
                                                className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${colorClass}`}
                                            >
                                                <IconComponent className="h-5 w-5" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        {notif.link ? (
                                                            <Link href={notif.link}>
                                                                <h3 className={`font-medium hover:underline ${!notif.is_read ? "text-primary" : ""}`}>
                                                                    {notif.title}
                                                                </h3>
                                                            </Link>
                                                        ) : (
                                                            <h3 className={`font-medium ${!notif.is_read ? "text-primary" : ""}`}>
                                                                {notif.title}
                                                            </h3>
                                                        )}
                                                        {notif.message && (
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {notif.message}
                                                            </p>
                                                        )}
                                                        <p className="text-xs text-muted-foreground mt-2">
                                                            {formatDistanceToNow(new Date(notif.created_at), {
                                                                addSuffix: true,
                                                                locale: idLocale,
                                                            })}
                                                        </p>
                                                    </div>
                                                    {!notif.is_read && (
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => handleMarkAsRead(notif.id)}
                                                            disabled={markReadMutation.isPending}
                                                            className="h-8 w-8 p-0 flex-shrink-0"
                                                        >
                                                            <Check className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

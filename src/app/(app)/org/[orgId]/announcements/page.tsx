"use client"

import { use } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { PageHeader } from "@/components/layout/PageHeader"
import { Input } from "@/components/shared/ui/input"
import { useAnnouncements } from "@/data/queries"
import { Megaphone, Plus, Pin, Search, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { Announcement } from "@/data/provider/types"

export default function AnnouncementsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: announcements = [], isLoading } = useAnnouncements(orgId)

    // Sort: pinned first, then by date
    const sortedAnnouncements = [...announcements].sort((a, b) => {
        if (a.is_pinned && !b.is_pinned) return -1
        if (!a.is_pinned && b.is_pinned) return 1
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    })

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Pengumuman"
                description="Informasi penting untuk seluruh anggota organisasi"
                actions={
                    <Button asChild>
                        <Link href={`/org/${orgId}/announcements/create`}>
                            <Plus className="h-4 w-4 mr-2" />
                            Buat Pengumuman
                        </Link>
                    </Button>
                }
            />

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari pengumuman..." className="pl-10" />
            </div>

            {/* Announcements List */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : sortedAnnouncements.length === 0 ? (
                <Card className="p-12 text-center">
                    <Megaphone className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Pengumuman</h3>
                    <p className="text-muted-foreground mb-4">
                        Buat pengumuman pertama untuk organisasi ini.
                    </p>
                    <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Pengumuman
                    </Button>
                </Card>
            ) : (
                <div className="space-y-4">
                    {sortedAnnouncements.map((announcement: Announcement) => (
                        <Card
                            key={announcement.id}
                            className={`hover:shadow-md transition-shadow ${announcement.is_pinned ? "border-primary/50 bg-primary/5" : ""}`}
                        >
                            <CardContent className="p-5">
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-2">
                                            {announcement.is_pinned && (
                                                <Badge variant="default" className="bg-primary">
                                                    <Pin className="h-3 w-3 mr-1" />
                                                    Disematkan
                                                </Badge>
                                            )}
                                            <span className="text-xs text-muted-foreground">
                                                {format(new Date(announcement.created_at), "dd MMM yyyy, HH:mm", { locale: idLocale })}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold mb-2">{announcement.title}</h3>
                                        <div
                                            className="text-muted-foreground line-clamp-3 prose prose-sm dark:prose-invert max-w-none"
                                            dangerouslySetInnerHTML={{
                                                __html: announcement.content.replace(/<[^>]*>/g, ' ').substring(0, 200) + '...'
                                            }}
                                        />
                                        {announcement.author_name && (
                                            <p className="text-xs text-muted-foreground mt-3">
                                                Oleh: {announcement.author_name}
                                            </p>
                                        )}
                                    </div>
                                    <Button variant="ghost" size="sm" asChild>
                                        <Link href={`/org/${orgId}/announcements/${announcement.id}`}>
                                            Detail
                                        </Link>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

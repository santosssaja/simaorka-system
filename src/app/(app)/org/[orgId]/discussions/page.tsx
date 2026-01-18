"use client"

import { use, useState } from "react"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Badge } from "@/components/shared/ui/badge"
import { Avatar, AvatarFallback } from "@/components/shared/ui/avatar"
import { PageHeader } from "@/components/layout/PageHeader"
import { Textarea } from "@/components/shared/ui/textarea"
import { Input } from "@/components/shared/ui/input"
import { useDiscussionThreads } from "@/data/queries"
import { MessageSquare, Plus, Search, MessageCircle, Pin, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { id as idLocale } from "date-fns/locale"
import type { DiscussionThread } from "@/data/provider/types"

export default function DiscussionsPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: threads = [], isLoading } = useDiscussionThreads(orgId)
    const [showNewThread, setShowNewThread] = useState(false)

    // Sort: pinned, then by updated_at
    const sortedThreads = [...threads].sort((a, b) => {
        if (a.is_pinned && !b.is_pinned) return -1
        if (!a.is_pinned && b.is_pinned) return 1
        return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    })

    return (
        <div className="p-4 lg:p-6 space-y-6">
            <PageHeader
                title="Diskusi"
                description="Forum diskusi untuk anggota organisasi"
                actions={
                    <Button onClick={() => setShowNewThread(!showNewThread)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Thread Baru
                    </Button>
                }
            />

            {/* New Thread Form */}
            {showNewThread && (
                <Card className="p-4 border-primary/50 bg-primary/5">
                    <div className="space-y-4">
                        <Input placeholder="Judul diskusi..." className="font-medium" />
                        <Textarea placeholder="Tulis isi diskusi di sini..." rows={3} />
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setShowNewThread(false)}>Batal</Button>
                            <Button>Buat Thread</Button>
                        </div>
                    </div>
                </Card>
            )}

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Cari diskusi..." className="pl-10" />
            </div>

            {/* Threads List */}
            {isLoading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            ) : threads.length === 0 ? (
                <Card className="p-12 text-center">
                    <MessageSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Belum Ada Diskusi</h3>
                    <p className="text-muted-foreground mb-4">
                        Mulai diskusi pertama dengan anggota organisasi.
                    </p>
                    <Button onClick={() => setShowNewThread(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Buat Thread
                    </Button>
                </Card>
            ) : (
                <div className="space-y-3">
                    {sortedThreads.map((thread: DiscussionThread) => (
                        <Card
                            key={thread.id}
                            className={`hover:shadow-md transition-shadow cursor-pointer ${thread.is_pinned ? "border-primary/30 bg-primary/5" : ""}`}
                        >
                            <CardContent className="p-4">
                                <div className="flex gap-4">
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback className="bg-primary/10 text-primary text-sm">
                                            {thread.author_name?.charAt(0) || "?"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            {thread.is_pinned && (
                                                <Pin className="h-4 w-4 text-primary" />
                                            )}
                                            <h3 className="font-semibold truncate">{thread.title}</h3>
                                        </div>
                                        <p className="text-sm text-muted-foreground line-clamp-2">{thread.content}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                            <span>{thread.author_name}</span>
                                            <span>•</span>
                                            <span>{format(new Date(thread.updated_at), "dd MMM HH:mm", { locale: idLocale })}</span>
                                            <span className="flex items-center gap-1 ml-auto">
                                                <MessageCircle className="h-3 w-3" />
                                                {thread.reply_count} balasan
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}

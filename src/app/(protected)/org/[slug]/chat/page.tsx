import { Backend } from "@/backend"
import { notFound, redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Input } from "@/components/shared/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Badge } from "@/components/shared/ui/badge"
import { Send, MoreVertical, Phone, Video, Search } from "lucide-react"

export default async function ChatPage({
    params,
}: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const user = await Backend.auth.getUser()

    if (!user) {
        redirect("/auth/login")
    }

    const organization = await Backend.organizations.getBySlug(slug)

    if (!organization) {
        notFound()
    }

    // Fetch initial chats
    const threads = await Backend.chat.listThreads()
    // Mock active thread selection (first one)
    const activeThread = threads.length > 0 ? threads[0] : null
    const messages = activeThread ? await Backend.chat.listMessages(activeThread.id) : []

    return (
        <div className="h-[calc(100vh-140px)] flex bg-background border rounded-lg overflow-hidden shadow-sm">
            {/* Sidebar: Chat List */}
            <div className="w-80 border-r flex flex-col bg-muted/10">
                <div className="p-4 border-b">
                    <h2 className="font-semibold mb-4 text-lg">Pesan</h2>
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Cari percakapan..." className="pl-8 bg-background" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {threads.map(thread => (
                        <div key={thread.id} className={`p-4 hover:bg-muted/50 cursor-pointer border-b last:border-0 ${activeThread?.id === thread.id ? "bg-muted/50" : ""}`}>
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarFallback>{thread.participants[0]?.name[0] || "?"}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-medium truncate">{thread.type === 'group' ? "Grup " : ""}{thread.participants[0]?.name}</span>
                                        <span className="text-xs text-muted-foreground">{new Date(thread.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">
                                        {thread.last_message ? thread.last_message.content : "Belum ada pesan"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main: Chat Window */}
            <div className="flex-1 flex flex-col">
                {activeThread ? (
                    <>
                        <div className="h-16 border-b flex items-center justify-between px-6 bg-background">
                            <div className="flex items-center gap-3">
                                <Avatar>
                                    <AvatarFallback>{activeThread.participants[0]?.name[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <div className="font-semibold">{activeThread.participants[0]?.name}</div>
                                    <div className="text-xs text-green-500 flex items-center gap-1">
                                        <span className="w-2 h-2 rounded-full bg-green-500"></span> Online
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon"><Phone className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><Video className="h-5 w-5" /></Button>
                                <Button variant="ghost" size="icon"><MoreVertical className="h-5 w-5" /></Button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/5">
                            {messages.map(msg => {
                                const isMe = msg.sender_id === "current-user" // Mock logic
                                return (
                                    <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                                        <div className={`max-w-[70%] rounded-lg p-3 ${isMe ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                                            <p className="text-sm">{msg.content}</p>
                                            <span className={`text-[10px] block text-right mt-1 ${isMe ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                                                {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="p-4 border-t bg-background">
                            <form className="flex gap-2">
                                <Input placeholder="Ketik pesan..." className="flex-1" />
                                <Button size="icon" type="submit">
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-muted-foreground">
                        Pilih percakapan untuk memulai
                    </div>
                )}
            </div>
        </div>
    )
}

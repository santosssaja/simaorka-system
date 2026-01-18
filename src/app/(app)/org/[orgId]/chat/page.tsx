"use client"

import { use, useState } from "react"
import { Card, CardContent } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Avatar, AvatarFallback } from "@/components/shared/ui/avatar"
import { Input } from "@/components/shared/ui/input"
import { useChatMessages } from "@/data/queries"
import { MessageCircle, Send, Loader2, Plus } from "lucide-react"

// Mock chat threads for now
const mockThreads = [
    { id: "chat-1", name: "Umum", unread: 2 },
    { id: "chat-2", name: "Pengurus", unread: 0 },
    { id: "chat-3", name: "Panitia Event", unread: 5 },
]

export default function ChatPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const [selectedThread, setSelectedThread] = useState("chat-1")
    const [message, setMessage] = useState("")
    const { data: messages = [], isLoading } = useChatMessages(selectedThread)

    const handleSend = () => {
        if (!message.trim()) return
        // Would call mutation here
        console.log("Send:", message)
        setMessage("")
    }

    return (
        <div className="h-[calc(100vh-64px)] flex">
            {/* Thread List */}
            <div className="w-64 border-r bg-muted/30 flex-shrink-0 hidden md:flex flex-col">
                <div className="p-4 border-b">
                    <h2 className="font-semibold">Chat</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {mockThreads.map(thread => (
                        <button
                            key={thread.id}
                            onClick={() => setSelectedThread(thread.id)}
                            className={`w-full p-3 text-left hover:bg-muted/50 transition-colors flex items-center gap-3 ${selectedThread === thread.id ? "bg-muted" : ""
                                }`}
                        >
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <MessageCircle className="h-5 w-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{thread.name}</p>
                                <p className="text-xs text-muted-foreground">Click to open</p>
                            </div>
                            {thread.unread > 0 && (
                                <span className="h-5 w-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                                    {thread.unread}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
                <div className="p-4 border-t">
                    <Button variant="outline" className="w-full" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        New Chat
                    </Button>
                </div>
            </div>

            {/* Chat Window */}
            <div className="flex-1 flex flex-col">
                {/* Chat Header */}
                <div className="p-4 border-b bg-background">
                    <h3 className="font-semibold">
                        {mockThreads.find(t => t.id === selectedThread)?.name || "Chat"}
                    </h3>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {isLoading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                            <MessageCircle className="h-12 w-12 mb-4 opacity-50" />
                            <p>Belum ada pesan.</p>
                            <p className="text-sm">Kirim pesan pertama untuk memulai chat.</p>
                        </div>
                    ) : (
                        messages.map((msg: any) => (
                            <div key={msg.id} className="flex gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="text-xs">U</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="text-sm">{msg.content}</p>
                                    <p className="text-xs text-muted-foreground mt-1">
                                        {new Date(msg.created_at).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Input */}
                <div className="p-4 border-t bg-background">
                    <div className="flex gap-2">
                        <Input
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            placeholder="Ketik pesan..."
                            onKeyDown={e => e.key === "Enter" && handleSend()}
                            className="flex-1"
                        />
                        <Button onClick={handleSend} disabled={!message.trim()}>
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

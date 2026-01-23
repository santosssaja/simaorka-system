"use client"

import { use, useState } from "react"
import { Card } from "@/components/shared/ui/card"
import { Button } from "@/components/shared/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/shared/ui/avatar"
import { Input } from "@/components/shared/ui/input"
import { useChatThreads, useChatMessages } from "@/data/queries"
import type { ChatThread, ChatMessage } from "@/data/provider/types"
import { MessageCircle, Send, Loader2, Plus } from "lucide-react"

export default function ChatPage({ params }: { params: Promise<{ orgId: string }> }) {
    const { orgId } = use(params)
    const { data: threads = [], isLoading: threadsLoading } = useChatThreads(orgId)
    const [selectedThread, setSelectedThread] = useState<string>("")
    const [message, setMessage] = useState("")

    // Auto-select first thread when threads load
    const activeThreadId = selectedThread || threads[0]?.id || ""
    const { data: messages = [], isLoading: messagesLoading } = useChatMessages(activeThreadId)

    const selectedThreadData = threads.find((t) => t.id === activeThreadId)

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
                    {threadsLoading ? (
                        <div className="flex justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        </div>
                    ) : threads.length === 0 ? (
                        <div className="p-4 text-center text-muted-foreground text-sm">
                            Belum ada chat.
                        </div>
                    ) : (
                        threads.map((thread: ChatThread) => (
                            <button
                                key={thread.id}
                                onClick={() => setSelectedThread(thread.id)}
                                className={`w-full p-3 text-left hover:bg-muted/50 transition-colors flex items-center gap-3 ${activeThreadId === thread.id ? "bg-muted" : ""
                                    }`}
                            >
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <MessageCircle className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">
                                        {thread.name || thread.participants?.map(p => p.name).join(", ") || "Chat"}
                                    </p>
                                    {thread.last_message && (
                                        <p className="text-xs text-muted-foreground truncate">
                                            {thread.last_message.content}
                                        </p>
                                    )}
                                </div>
                            </button>
                        ))
                    )}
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
                        {selectedThreadData?.name ||
                            selectedThreadData?.participants?.map(p => p.name).join(", ") ||
                            "Pilih Chat"}
                    </h3>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messagesLoading ? (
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
                        messages.map((msg: ChatMessage) => (
                            <div key={msg.id} className="flex gap-3">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="text-xs">
                                        {msg.sender_name?.charAt(0) || "U"}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-medium text-sm">{msg.sender_name}</span>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(msg.created_at).toLocaleTimeString()}
                                        </span>
                                    </div>
                                    <p className="text-sm">{msg.content}</p>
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

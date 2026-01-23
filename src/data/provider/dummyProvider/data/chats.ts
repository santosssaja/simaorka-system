// Dummy data for chats
import type { ChatThread, ChatMessage } from "../../types"

export const mockChatThreads: ChatThread[] = [
    {
        id: "chat-1",
        organization_id: "org-hmif",
        name: "Panitia Hackathon 2026",
        type: "group",
        participants: [
            { user_id: "user-1", name: "Ahmad Santoso", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad" },
            { user_id: "user-2", name: "Siti Rahayu", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti" },
            { user_id: "user-3", name: "Budi Hartono", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi" },
        ],
        last_message: {
            id: "msg-5",
            thread_id: "chat-1",
            sender_id: "user-2",
            sender_name: "Siti Rahayu",
            content: "Oke, meeting jam 3 ya!",
            created_at: "2026-01-22T10:30:00Z",
        },
        updated_at: "2026-01-22T10:30:00Z",
    },
    {
        id: "chat-2",
        organization_id: "org-hmif",
        type: "direct",
        participants: [
            { user_id: "user-1", name: "Ahmad Santoso", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad" },
            { user_id: "user-2", name: "Siti Rahayu", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti" },
        ],
        last_message: {
            id: "msg-10",
            thread_id: "chat-2",
            sender_id: "user-1",
            sender_name: "Ahmad Santoso",
            content: "Sudah kirim proposal ke email ya",
            created_at: "2026-01-21T16:00:00Z",
        },
        updated_at: "2026-01-21T16:00:00Z",
    },
    {
        id: "chat-3",
        organization_id: "org-bem",
        name: "Koordinator Divisi",
        type: "group",
        participants: [
            { user_id: "user-3", name: "Budi Hartono", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi" },
            { user_id: "user-4", name: "Dewi Lestari", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dewi" },
            { user_id: "user-5", name: "Eko Prasetyo", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=eko" },
        ],
        last_message: {
            id: "msg-15",
            thread_id: "chat-3",
            sender_id: "user-3",
            sender_name: "Budi Hartono",
            content: "Jangan lupa submit laporan bulanan ya",
            created_at: "2026-01-20T09:00:00Z",
        },
        updated_at: "2026-01-20T09:00:00Z",
    },
]

export const mockChatMessages: ChatMessage[] = [
    // Chat 1 messages
    {
        id: "msg-1",
        thread_id: "chat-1",
        sender_id: "user-1",
        sender_name: "Ahmad Santoso",
        content: "Halo semua! Selamat datang di grup panitia Hackathon 2026 🎉",
        created_at: "2026-01-20T08:00:00Z",
    },
    {
        id: "msg-2",
        thread_id: "chat-1",
        sender_id: "user-2",
        sender_name: "Siti Rahayu",
        content: "Halo! Excited untuk project ini",
        created_at: "2026-01-20T08:05:00Z",
    },
    {
        id: "msg-3",
        thread_id: "chat-1",
        sender_id: "user-3",
        sender_name: "Budi Hartono",
        content: "Keren! Kapan kita mulai meeting pertama?",
        created_at: "2026-01-20T08:10:00Z",
    },
    {
        id: "msg-4",
        thread_id: "chat-1",
        sender_id: "user-1",
        sender_name: "Ahmad Santoso",
        content: "Gimana kalau besok jam 3 sore?",
        created_at: "2026-01-22T10:00:00Z",
    },
    {
        id: "msg-5",
        thread_id: "chat-1",
        sender_id: "user-2",
        sender_name: "Siti Rahayu",
        content: "Oke, meeting jam 3 ya!",
        created_at: "2026-01-22T10:30:00Z",
    },
    // Chat 2 messages
    {
        id: "msg-6",
        thread_id: "chat-2",
        sender_id: "user-2",
        sender_name: "Siti Rahayu",
        content: "Hai, proposal hackathonnya sudah selesai?",
        created_at: "2026-01-21T14:00:00Z",
    },
    {
        id: "msg-7",
        thread_id: "chat-2",
        sender_id: "user-1",
        sender_name: "Ahmad Santoso",
        content: "Sudah, tinggal finalisasi sedikit",
        created_at: "2026-01-21T14:30:00Z",
    },
    {
        id: "msg-8",
        thread_id: "chat-2",
        sender_id: "user-2",
        sender_name: "Siti Rahayu",
        content: "Oke mantap! Kirim ke email koordinator ya kalau sudah",
        created_at: "2026-01-21T15:00:00Z",
    },
    {
        id: "msg-10",
        thread_id: "chat-2",
        sender_id: "user-1",
        sender_name: "Ahmad Santoso",
        content: "Sudah kirim proposal ke email ya",
        created_at: "2026-01-21T16:00:00Z",
    },
]

// Helper functions
export function getChatThreadsByOrgId(orgId: string): ChatThread[] {
    return mockChatThreads.filter((c) => c.organization_id === orgId)
}

export function getChatThreadById(id: string): ChatThread | undefined {
    return mockChatThreads.find((c) => c.id === id)
}

export function getMessagesByThreadId(threadId: string): ChatMessage[] {
    return mockChatMessages.filter((m) => m.thread_id === threadId)
}

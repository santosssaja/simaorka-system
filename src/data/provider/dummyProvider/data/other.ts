// Dummy Data - Documents, Votes, Discussions, Chat
import type { OrgDocument, Vote, DiscussionThread, DiscussionPost, ChatThread, ChatMessage } from "../../types"

// Documents
export const mockDocuments: OrgDocument[] = [
    {
        id: "doc-1",
        organization_id: "org-1",
        title: "AD/ART HIMTI 2024",
        type: "file",
        url: "#",
        size_bytes: 2500000,
        access_level: "all_members",
        created_at: "2024-01-15T00:00:00Z",
    },
    {
        id: "doc-2",
        organization_id: "org-1",
        title: "Template Surat Keluar",
        type: "file",
        url: "#",
        size_bytes: 150000,
        access_level: "admin",
        created_at: "2024-06-01T00:00:00Z",
    },
    {
        id: "doc-3",
        organization_id: "org-1",
        title: "Link Pendaftaran Hackathon",
        type: "link",
        url: "https://forms.google.com/hackathon2026",
        access_level: "all_members",
        created_at: "2026-01-01T00:00:00Z",
    },
]

// Votes
export const mockVotes: Vote[] = [
    {
        id: "vote-1",
        organization_id: "org-1",
        title: "Pemilihan Ketua HIMTI 2026",
        description: "Pemilihan ketua HIMTI periode 2026-2027. Pilih kandidat terbaik menurutmu!",
        start_at: "2026-02-01T00:00:00Z",
        end_at: "2026-02-07T23:59:59Z",
        status: "active",
        options: [
            { id: "opt-1", label: "Ahmad Pratama" },
            { id: "opt-2", label: "Dewi Lestari" },
            { id: "opt-3", label: "Abstain" },
        ],
    },
    {
        id: "vote-2",
        organization_id: "org-1",
        title: "Tema Hackathon 2026",
        description: "Pilih tema untuk Hackathon HIMTI 2026.",
        start_at: "2026-01-15T00:00:00Z",
        end_at: "2026-01-22T23:59:59Z",
        status: "completed",
        my_vote: "opt-a",
        options: [
            { id: "opt-a", label: "Smart Campus" },
            { id: "opt-b", label: "Sustainable Tech" },
            { id: "opt-c", label: "AI for Good" },
        ],
    },
]

// Discussions
export const mockDiscussionThreads: DiscussionThread[] = [
    {
        id: "thread-1",
        organization_id: "org-1",
        title: "Diskusi Rencana Kegiatan 2026",
        content: "Mari kita bahas rencana kegiatan tahun ini. Ada ide-ide menarik untuk program kerja?",
        author_id: "user-2",
        author_name: "Ahmad Ketua",
        created_at: "2026-01-10T00:00:00Z",
        updated_at: "2026-01-15T00:00:00Z",
        reply_count: 5,
        is_pinned: true,
        is_locked: false,
    },
    {
        id: "thread-2",
        organization_id: "org-1",
        title: "Feedback Workshop ML",
        content: "Mohon feedback dari peserta Workshop Machine Learning kemarin. Apa yang perlu diperbaiki?",
        author_id: "user-3",
        author_name: "Siti Sekretaris",
        created_at: "2026-01-20T00:00:00Z",
        updated_at: "2026-01-20T00:00:00Z",
        reply_count: 3,
        is_pinned: false,
        is_locked: false,
    },
]

export const mockDiscussionPosts: DiscussionPost[] = [
    {
        id: "post-1",
        thread_id: "thread-1",
        content: "Saya setuju dengan rencana mengadakan lebih banyak workshop teknis!",
        author_id: "user-1",
        author_name: "Demo User",
        created_at: "2026-01-12T00:00:00Z",
    },
    {
        id: "post-2",
        thread_id: "thread-1",
        content: "Bagaimana kalau kita juga adakan company visit ke startup lokal?",
        author_id: "user-3",
        author_name: "Siti Sekretaris",
        created_at: "2026-01-13T00:00:00Z",
    },
]

// Chat
export const mockChatThreads: ChatThread[] = [
    {
        id: "chat-1",
        organization_id: "org-1",
        type: "group",
        name: "Panitia Hackathon",
        participants: [
            { user_id: "user-1", name: "Demo User" },
            { user_id: "user-2", name: "Ahmad Ketua" },
            { user_id: "user-3", name: "Siti Sekretaris" },
        ],
        updated_at: new Date().toISOString(),
    },
]

export const mockChatMessages: ChatMessage[] = [
    {
        id: "msg-1",
        thread_id: "chat-1",
        sender_id: "user-2",
        sender_name: "Ahmad Ketua",
        content: "Halo tim, bagaimana progress persiapan hackathon?",
        created_at: "2026-01-18T10:00:00Z",
    },
    {
        id: "msg-2",
        thread_id: "chat-1",
        sender_id: "user-3",
        sender_name: "Siti Sekretaris",
        content: "Untuk dokumentasi sudah siap. Tinggal finalisasi rundown acara.",
        created_at: "2026-01-18T10:05:00Z",
    },
]

// Dummy data for discussions
import type { DiscussionThread, DiscussionPost } from "../../types"

export const mockDiscussions: DiscussionThread[] = [
    {
        id: "disc-1",
        organization_id: "org-hmif",
        title: "Ide untuk Acara Tahunan HMIF 2026",
        content: `<p>Halo teman-teman HMIF! 👋</p>
<p>Menjelang tahun baru, saya ingin mengajak kita semua untuk brainstorming ide acara tahunan HMIF 2026. Beberapa ide yang sudah terpikirkan:</p>
<ul>
<li>Hackathon dengan tema AI/ML</li>
<li>Workshop series tentang Web Development</li>
<li>Kompetisi coding tingkat kampus</li>
</ul>
<p>Apa pendapat kalian? Ada ide lain?</p>`,
        author_id: "user-1",
        author_name: "Ahmad Santoso",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad",
        created_at: "2026-01-15T10:00:00Z",
        updated_at: "2026-01-20T14:30:00Z",
        reply_count: 8,
        is_pinned: true,
        is_locked: false,
    },
    {
        id: "disc-2",
        organization_id: "org-hmif",
        title: "Diskusi: Penggunaan TypeScript vs JavaScript",
        content: `<p>Sesuai judul, saya ingin tahu pendapat teman-teman tentang penggunaan TypeScript dibanding JavaScript murni untuk project-project kita.</p>
<p>Pros TypeScript yang saya lihat:</p>
<ul>
<li>Type safety</li>
<li>Better IDE support</li>
<li>Easier refactoring</li>
</ul>
<p>Cons:</p>
<ul>
<li>Learning curve</li>
<li>Setup lebih kompleks</li>
</ul>`,
        author_id: "user-2",
        author_name: "Siti Rahayu",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti",
        created_at: "2026-01-18T09:00:00Z",
        updated_at: "2026-01-19T16:00:00Z",
        reply_count: 12,
        is_pinned: false,
        is_locked: false,
    },
    {
        id: "disc-3",
        organization_id: "org-bem",
        title: "Rapat Koordinasi BEM - Agenda Februari",
        content: `<p>Thread ini untuk membahas agenda rapat koordinasi BEM bulan Februari.</p>
<p>Agenda sementara:</p>
<ol>
<li>Laporan keuangan Januari</li>
<li>Progress kegiatan berjalan</li>
<li>Rencana kegiatan Februari</li>
<li>Evaluasi kinerja divisi</li>
</ol>`,
        author_id: "user-3",
        author_name: "Budi Hartono",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
        created_at: "2026-01-20T08:00:00Z",
        updated_at: "2026-01-21T10:00:00Z",
        reply_count: 5,
        is_pinned: true,
        is_locked: false,
    },
    {
        id: "disc-4",
        organization_id: "org-robotika",
        title: "[SOLVED] Masalah Motor Driver L298N",
        content: `<p>UPDATE: Masalah sudah solved! Terima kasih atas bantuan semuanya.</p>
<hr />
<p>Original post:</p>
<p>Saya mengalami masalah dengan motor driver L298N, motor tidak berputar meskipun sudah powered. Ada yang pernah mengalami hal serupa?</p>`,
        author_id: "user-4",
        author_name: "Dewi Lestari",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dewi",
        created_at: "2026-01-10T11:00:00Z",
        updated_at: "2026-01-12T09:30:00Z",
        reply_count: 15,
        is_pinned: false,
        is_locked: true,
    },
]

export const mockDiscussionPosts: DiscussionPost[] = [
    {
        id: "post-1",
        thread_id: "disc-1",
        content: "Saya sangat mendukung ide Hackathon! Mungkin bisa kolaborasi dengan komunitas tech lokal?",
        author_id: "user-2",
        author_name: "Siti Rahayu",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti",
        created_at: "2026-01-15T11:30:00Z",
    },
    {
        id: "post-2",
        thread_id: "disc-1",
        content: "Setuju! Kalau Hackathon, tema Sustainable Tech juga menarik lho.",
        author_id: "user-3",
        author_name: "Budi Hartono",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
        created_at: "2026-01-15T14:00:00Z",
        parent_id: "post-1",
    },
    {
        id: "post-3",
        thread_id: "disc-2",
        content: "Menurut saya TypeScript worth it untuk project besar. Untuk project kecil atau quick prototype, JavaScript masih okay.",
        author_id: "user-1",
        author_name: "Ahmad Santoso",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmad",
        created_at: "2026-01-18T10:00:00Z",
    },
    {
        id: "post-4",
        thread_id: "disc-4",
        content: "Coba cek power supply-nya, L298N butuh supply terpisah untuk motor karena drop voltage cukup besar.",
        author_id: "user-5",
        author_name: "Eko Prasetyo",
        author_avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=eko",
        created_at: "2026-01-10T12:00:00Z",
    },
]

// Helper functions
export function getDiscussionsByOrgId(orgId: string): DiscussionThread[] {
    return mockDiscussions.filter((d) => d.organization_id === orgId)
}

export function getDiscussionById(id: string): DiscussionThread | undefined {
    return mockDiscussions.find((d) => d.id === id)
}

export function getPostsByThreadId(threadId: string): DiscussionPost[] {
    return mockDiscussionPosts.filter((p) => p.thread_id === threadId)
}

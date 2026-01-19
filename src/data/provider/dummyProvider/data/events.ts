// Dummy Data - Events
import type { Event } from "../../types"

// Generate dates relative to "now"
const now = new Date()
const addDays = (days: number) => new Date(now.getTime() + days * 86400000).toISOString()
const subtractDays = (days: number) => new Date(now.getTime() - days * 86400000).toISOString()

export const mockEvents: Event[] = [
    // HMIF Public Events
    {
        id: "event-1",
        organization_id: "org-hmif",
        title: "Workshop Machine Learning",
        description: `<h2>Workshop Machine Learning untuk Pemula</h2>
<p>Workshop pengenalan <strong>Machine Learning</strong> dengan Python dan TensorFlow.</p>
<h3>Materi:</h3>
<ul>
<li>Pengenalan ML dan contoh aplikasi</li>
<li>Setup environment Python</li>
<li>Basic TensorFlow</li>
<li>Hands-on: Image Classification</li>
</ul>
<p><em>Cocok untuk pemula yang ingin belajar AI!</em></p>`,
        location: "Lab Komputer Lt. 2",
        start_at: addDays(10),
        end_at: addDays(10),
        is_public: true,
        max_attendees: 50,
        attendees_count: 35,
        my_attendance: "going",
        created_at: subtractDays(5),
    },
    {
        id: "event-2",
        organization_id: "org-hmif",
        title: "Sharing Session: Karir di Tech Industry",
        description: `<p>Sharing dari alumni yang bekerja di perusahaan tech ternama seperti Google, Gojek, dan Tokopedia.</p>
<blockquote><p>Dapatkan insight langsung dari praktisi industri!</p></blockquote>`,
        location: "Auditorium Utama",
        start_at: addDays(18),
        end_at: addDays(18),
        is_public: true,
        attendees_count: 100,
        created_at: subtractDays(3),
    },
    // HMIF Private Event (only visible to members)
    {
        id: "event-hmif-private",
        organization_id: "org-hmif",
        title: "Rapat Koordinasi Internal HMIF",
        description: `<p>Rapat internal untuk membahas program kerja semester depan.</p>
<p><strong>Agenda:</strong></p>
<ol>
<li>Evaluasi program kerja</li>
<li>Pembahasan anggaran</li>
<li>Perencanaan event mendatang</li>
</ol>`,
        location: "Ruang Rapat HMIF",
        start_at: addDays(5),
        end_at: addDays(5),
        is_public: false,
        max_attendees: 20,
        attendees_count: 15,
        created_at: subtractDays(1),
    },
    // BEM Public Events
    {
        id: "event-4",
        organization_id: "org-bem",
        title: "Forum Aspirasi Mahasiswa",
        description: `<h2>Forum Aspirasi Mahasiswa</h2>
<p>Forum untuk menampung aspirasi dan keluhan mahasiswa terkait fasilitas kampus.</p>`,
        location: "Aula Fakultas",
        start_at: addDays(7),
        end_at: addDays(7),
        is_public: true,
        attendees_count: 80,
        created_at: subtractDays(2),
    },
    // BEM Private Event
    {
        id: "event-bem-private",
        organization_id: "org-bem",
        title: "Rapat Kabinet BEM",
        description: `<p>Rapat tertutup kabinet BEM untuk membahas strategi semester ini.</p>`,
        location: "Sekretariat BEM",
        start_at: addDays(3),
        end_at: addDays(3),
        is_public: false,
        max_attendees: 15,
        attendees_count: 12,
        created_at: subtractDays(1),
    },
    // UKM Robotika Events
    {
        id: "event-5",
        organization_id: "org-robotik",
        title: "Pelatihan Arduino untuk Pemula",
        description: `<p>Belajar dasar-dasar IoT dan pemrograman mikrokontroler Arduino dari nol.</p>`,
        location: "Lab Robotika",
        start_at: addDays(14),
        end_at: addDays(14),
        is_public: true,
        max_attendees: 30,
        attendees_count: 28,
        created_at: subtractDays(7),
    },
    // More public events from various orgs
    {
        id: "event-6",
        organization_id: "org-foto",
        title: "Photo Walk: Golden Hour",
        description: `<p>Hunting foto bersama saat golden hour di area kampus.</p>
<p><em>Bawa kamera sendiri!</em></p>`,
        location: "Meeting Point: Taman Kampus",
        start_at: addDays(5),
        end_at: addDays(5),
        is_public: true,
        attendees_count: 25,
        created_at: subtractDays(1),
    },
    {
        id: "event-7",
        organization_id: "org-musik",
        title: "Konser Akustik Semester",
        description: `<p>Penampilan musik akustik dari anggota UKM Musik. Free entry untuk semua mahasiswa!</p>`,
        location: "Open Stage Student Center",
        start_at: addDays(21),
        end_at: addDays(21),
        is_public: true,
        attendees_count: 150,
        created_at: subtractDays(5),
    },
    {
        id: "event-8",
        organization_id: "org-startup",
        title: "Startup Pitching Competition",
        description: `<p>Kompetisi pitching ide startup dengan juri investor sungguhan. Hadiah dana hibah!</p>`,
        location: "Incubation Center",
        start_at: addDays(25),
        end_at: addDays(25),
        is_public: true,
        max_attendees: 20,
        attendees_count: 15,
        created_at: subtractDays(8),
    },
    {
        id: "event-9",
        organization_id: "org-hmif",
        title: "Hackathon HMIF 2026",
        description: `<h2>Hackathon HMIF 2026</h2>
<p>Kompetisi pemrograman <strong>24 jam</strong> dengan tema <em>Smart Campus</em>.</p>
<p>🏆 Hadiah jutaan rupiah!</p>`,
        location: "Gedung Teknik Lt. 5",
        start_at: addDays(30),
        end_at: addDays(31),
        is_public: true,
        max_attendees: 100,
        attendees_count: 45,
        created_at: subtractDays(10),
    },
]

// Get all events for an org (includes private for members)
export function getEventsByOrgId(orgId: string): Event[] {
    return mockEvents.filter((e) => e.organization_id === orgId)
}

// Get only public events (for global /events page)
export function getPublicEvents(): Event[] {
    return mockEvents.filter((e) => e.is_public)
}

export function getUpcomingEvents(limit?: number): Event[] {
    const upcoming = mockEvents
        .filter((e) => new Date(e.start_at) > new Date())
        .sort((a, b) => new Date(a.start_at).getTime() - new Date(b.start_at).getTime())
    return limit ? upcoming.slice(0, limit) : upcoming
}

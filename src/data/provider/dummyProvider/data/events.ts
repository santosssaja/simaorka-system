// Dummy Data - Events
import type { Event } from "../../types"

// Generate dates relative to "now"
const now = new Date()
const addDays = (days: number) => new Date(now.getTime() + days * 86400000).toISOString()
const subtractDays = (days: number) => new Date(now.getTime() - days * 86400000).toISOString()

export const mockEvents: Event[] = [
    {
        id: "event-1",
        organization_id: "org-1",
        title: "Workshop Machine Learning",
        description: "Workshop pengenalan Machine Learning dengan Python dan TensorFlow. Cocok untuk pemula yang ingin belajar AI.",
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
        organization_id: "org-1",
        title: "Sharing Session: Karir di Tech Industry",
        description: "Sharing dari alumni yang bekerja di perusahaan tech ternama seperti Google, Gojek, dan Tokopedia.",
        location: "Auditorium Utama",
        start_at: addDays(18),
        end_at: addDays(18),
        is_public: true,
        attendees_count: 100,
        created_at: subtractDays(3),
    },
    {
        id: "event-3",
        organization_id: "org-1",
        title: "Hackathon HIMTI 2026",
        description: "Kompetisi pemrograman 24 jam dengan tema Smart Campus. Hadiah jutaan rupiah!",
        location: "Gedung Teknik Lt. 5",
        start_at: addDays(30),
        end_at: addDays(31),
        is_public: true,
        max_attendees: 100,
        attendees_count: 45,
        created_at: subtractDays(10),
    },
    {
        id: "event-4",
        organization_id: "org-2",
        title: "Forum Aspirasi Mahasiswa",
        description: "Forum untuk menampung aspirasi dan keluhan mahasiswa terkait fasilitas kampus.",
        location: "Aula Fakultas",
        start_at: addDays(7),
        end_at: addDays(7),
        is_public: true,
        attendees_count: 80,
        created_at: subtractDays(2),
    },
    {
        id: "event-5",
        organization_id: "org-3",
        title: "Pelatihan Arduino untuk Pemula",
        description: "Belajar dasar-dasar IoT dan pemrograman mikrokontroler Arduino dari nol.",
        location: "Lab Robotika",
        start_at: addDays(14),
        end_at: addDays(14),
        is_public: true,
        max_attendees: 30,
        attendees_count: 28,
        created_at: subtractDays(7),
    },
    {
        id: "event-6",
        organization_id: "org-4",
        title: "Photo Walk: Golden Hour",
        description: "Hunting foto bersama saat golden hour di area kampus. Bawa kamera sendiri!",
        location: "Meeting Point: Taman Kampus",
        start_at: addDays(5),
        end_at: addDays(5),
        is_public: true,
        attendees_count: 25,
        created_at: subtractDays(1),
    },
    {
        id: "event-7",
        organization_id: "org-6",
        title: "Konser Akustik Semester",
        description: "Penampilan musik akustik dari anggota UKM Musik. Free entry untuk semua mahasiswa!",
        location: "Open Stage Student Center",
        start_at: addDays(21),
        end_at: addDays(21),
        is_public: true,
        attendees_count: 150,
        created_at: subtractDays(5),
    },
    {
        id: "event-8",
        organization_id: "org-9",
        title: "Startup Pitching Competition",
        description: "Kompetisi pitching ide startup dengan juri investor sungguhan. Hadiah dana hibah!",
        location: "Incubation Center",
        start_at: addDays(25),
        end_at: addDays(25),
        is_public: true,
        max_attendees: 20,
        attendees_count: 15,
        created_at: subtractDays(8),
    },
]

export function getEventsByOrgId(orgId: string): Event[] {
    return mockEvents.filter((e) => e.organization_id === orgId)
}

export function getPublicEvents(): Event[] {
    return mockEvents.filter((e) => e.is_public)
}

export function getUpcomingEvents(limit?: number): Event[] {
    const upcoming = mockEvents
        .filter((e) => new Date(e.start_at) > new Date())
        .sort((a, b) => new Date(a.start_at).getTime() - new Date(b.start_at).getTime())
    return limit ? upcoming.slice(0, limit) : upcoming
}

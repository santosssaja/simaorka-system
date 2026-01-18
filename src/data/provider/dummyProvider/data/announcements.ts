// Dummy Data - Announcements
import type { Announcement } from "../../types"

const now = new Date()
const subtractDays = (days: number) => new Date(now.getTime() - days * 86400000).toISOString()

export const mockAnnouncements: Announcement[] = [
    {
        id: "ann-1",
        organization_id: "org-1",
        title: "Rapat Anggota Bulanan",
        content: "Rapat anggota bulanan akan dilaksanakan pada hari Sabtu, 25 Januari 2026 pukul 14:00 WIB di Ruang Seminar Lt. 3. Kehadiran wajib untuk seluruh anggota aktif.",
        is_pinned: true,
        author_name: "Ahmad Ketua",
        created_at: subtractDays(3),
        is_read: false,
    },
    {
        id: "ann-2",
        organization_id: "org-1",
        title: "Pendaftaran Panitia Hackathon 2026",
        content: "Pendaftaran panitia untuk Hackathon HIMTI 2026 sudah dibuka! Tersedia divisi: Acara, Humas, Dokumentasi, Konsumsi, dan Logistik. Daftar melalui link di bawah.",
        is_pinned: false,
        author_name: "Siti Sekretaris",
        created_at: subtractDays(5),
        is_read: true,
    },
    {
        id: "ann-3",
        organization_id: "org-1",
        title: "Pengumpulan Iuran Semester Genap",
        content: "Iuran anggota semester genap sebesar Rp 50.000 dapat dibayarkan ke bendahara atau via transfer. Batas waktu: 31 Januari 2026.",
        is_pinned: false,
        author_name: "Budi Bendahara",
        created_at: subtractDays(7),
        is_read: false,
    },
    {
        id: "ann-4",
        organization_id: "org-2",
        title: "Hasil Musyawarah Besar BEM",
        content: "Hasil musyawarah besar BEM periode 2026/2027 sudah dapat diakses. Terima kasih atas partisipasi seluruh anggota.",
        is_pinned: true,
        author_name: "Ketua BEM",
        created_at: subtractDays(1),
        is_read: false,
    },
    {
        id: "ann-5",
        organization_id: "org-3",
        title: "Jadwal Latihan Mingguan",
        content: "Latihan rutin UKM Robotika setiap Selasa dan Kamis pukul 16:00-18:00 di Lab Robotika. Harap membawa laptop masing-masing.",
        is_pinned: true,
        author_name: "Ketua Robotika",
        created_at: subtractDays(10),
        is_read: true,
    },
]

export function getAnnouncementsByOrgId(orgId: string): Announcement[] {
    return mockAnnouncements.filter((a) => a.organization_id === orgId)
}

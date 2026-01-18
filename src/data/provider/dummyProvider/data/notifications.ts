// Dummy Data - Notifications
import type { Notification } from "../../types"

const now = new Date()
const subtractHours = (hours: number) => new Date(now.getTime() - hours * 3600000).toISOString()

export const mockNotifications: Notification[] = [
    {
        id: "notif-1",
        user_id: "user-1",
        type: "announcement",
        title: "Pengumuman Baru: Rapat Anggota Bulanan",
        message: "HIMTI baru saja memposting pengumuman baru.",
        link: "/org/himti/announcements",
        is_read: false,
        created_at: subtractHours(2),
    },
    {
        id: "notif-2",
        user_id: "user-1",
        type: "event",
        title: "Pengingat: Workshop Machine Learning",
        message: "Acara dimulai dalam 10 hari. Jangan lupa hadir!",
        link: "/org/himti/events",
        is_read: false,
        created_at: subtractHours(12),
    },
    {
        id: "notif-3",
        user_id: "user-1",
        type: "member",
        title: "Pendaftaran Anggota Diterima",
        message: "Selamat! Kamu telah diterima sebagai anggota HIMTI.",
        link: "/org/himti",
        is_read: true,
        created_at: subtractHours(48),
    },
    {
        id: "notif-4",
        user_id: "user-1",
        type: "finance",
        title: "Pengingat Iuran",
        message: "Iuran semester genap belum dibayar. Batas waktu: 31 Jan 2026.",
        link: "/org/himti/finance",
        is_read: false,
        created_at: subtractHours(24),
    },
    {
        id: "notif-5",
        user_id: "user-1",
        type: "vote",
        title: "Voting Baru Tersedia",
        message: "Pemilihan Ketua HIMTI 2026 sudah dibuka. Gunakan hak suaramu!",
        link: "/org/himti/votes",
        is_read: false,
        created_at: subtractHours(6),
    },
]

export function getNotificationsByUserId(userId: string): Notification[] {
    return mockNotifications.filter((n) => n.user_id === userId)
}

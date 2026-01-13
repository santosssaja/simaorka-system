import { Notification } from "../interfaces/types"
import { NotificationRepository } from "../interfaces/repositories"

const notificationsData: Notification[] = [
    {
        id: "1",
        user_id: "user-1",
        title: "Pengajuan Jabatan Baru",
        message: "Siti mengajukan diri sebagai Sekretaris",
        type: "org_application",
        link: "/admin/role-requests",
        is_read: false,
        created_at: new Date("2024-02-10").toISOString(),
    },
    {
        id: "2",
        user_id: "user-1",
        title: "Reminder: Acara Besok",
        message: "Workshop Arduino Dasar",
        type: "event",
        link: "/events/1",
        is_read: false,
        created_at: new Date("2024-02-14").toISOString(),
    },
    {
        id: "3",
        user_id: "user-1",
        title: "Pengumuman Baru",
        message: "Rapat koordinasi BEM",
        type: "announcement",
        link: "/announcements",
        is_read: true,
        created_at: new Date("2024-02-08").toISOString(),
    },
]

export class DummyNotificationRepository implements NotificationRepository {
    async list(): Promise<Notification[]> {
        return notificationsData
    }

    async markAsRead(id: string): Promise<void> {
        const notification = notificationsData.find((n) => n.id === id)
        if (notification) {
            notification.is_read = true
        }
    }
}

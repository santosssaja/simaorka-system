import { Notification } from "../interfaces/types"
import { NotificationRepository } from "../interfaces/repositories"

export class SupabaseNotificationRepository implements NotificationRepository {
    async list(): Promise<Notification[]> {
        return []
    }
    async markAsRead(id: string): Promise<void> { }
}

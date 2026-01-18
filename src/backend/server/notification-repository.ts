import { Notification } from "../interfaces/types"
import { NotificationRepository } from "../interfaces/repositories"
import { API_URL } from "@/lib/config"

export class ServerNotificationRepository implements NotificationRepository {
    async list(): Promise<Notification[]> {
        try {
            const res = await fetch(`${API_URL}/notifications`)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }
    async markAsRead(id: string): Promise<void> {
        await fetch(`${API_URL}/notifications/${id}/read`, {
            method: 'POST'
        })
    }
}

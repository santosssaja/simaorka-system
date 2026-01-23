// Notifications API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { Notification } from "../types"

export const notificationsApi = {
    /**
     * List user's notifications
     */
    async list(): Promise<Notification[]> {
        const response: any = await apiCall(
            apiClient.get<PaginatedResponse<Notification>>("/notifications/")
        )
        const data = response.data || response
        return data.results || []
    },

    /**
     * Get notification by ID
     */
    async getById(id: string): Promise<Notification | null> {
        try {
            return await apiCall(apiClient.get<Notification>(`/notifications/${id}/`))
        } catch {
            return null
        }
    },

    /**
     * Mark single notification as read
     */
    async markRead(id: string): Promise<void> {
        await apiClient.post(`/notifications/${id}/read/`)
    },

    /**
     * Mark all notifications as read
     */
    async markAllRead(): Promise<void> {
        await apiClient.post("/notifications/read-all/")
    },

    /**
     * Delete notification
     */
    async delete(id: string): Promise<void> {
        await apiClient.delete(`/notifications/${id}/`)
    },

    /**
     * Get unread count
     */
    async getUnreadCount(): Promise<number> {
        try {
            const response = await apiCall(
                apiClient.get<{ unread_count: number }>("/notifications/unread-count/")
            )
            return response.unread_count
        } catch {
            // Fallback: count from list
            const notifications = await this.list()
            return notifications.filter((n) => !n.is_read).length
        }
    },
}

export default notificationsApi

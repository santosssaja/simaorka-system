// Announcements API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { Announcement } from "../types"

export const announcementsApi = {
    /**
     * List announcements for an organization
     */
    async list(orgId: string): Promise<Announcement[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<Announcement>>(`/orgs/${orgId}/content/announcements/`)
        )
        return response.results ? response.results : (response as unknown as Announcement[])
    },

    /**
     * Get announcement by ID
     */
    async getById(orgId: string, id: string): Promise<Announcement | null> {
        try {
            return await apiCall(
                apiClient.get<Announcement>(`/orgs/${orgId}/content/announcements/${id}/`)
            )
        } catch {
            return null
        }
    },

    /**
     * Create announcement
     */
    async create(
        orgId: string,
        data: Omit<Announcement, "id" | "created_at" | "created_by">
    ): Promise<Announcement> {
        return apiCall(
            apiClient.post<Announcement>(`/orgs/${orgId}/content/announcements/`, data)
        )
    },

    /**
     * Update announcement
     */
    async update(orgId: string, id: string, data: Partial<Announcement>): Promise<Announcement> {
        return apiCall(
            apiClient.patch<Announcement>(`/orgs/${orgId}/content/announcements/${id}/`, data)
        )
    },

    /**
     * Delete announcement
     */
    async delete(orgId: string, id: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/content/announcements/${id}/`)
    },

    /**
     * Pin/unpin announcement
     */
    async setPinned(orgId: string, id: string, pinned: boolean): Promise<Announcement> {
        return apiCall(
            apiClient.patch<Announcement>(`/orgs/${orgId}/content/announcements/${id}/`, {
                is_pinned: pinned,
            })
        )
    },
}

export default announcementsApi

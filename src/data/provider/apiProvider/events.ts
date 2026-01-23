// Events API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { Event, AttendanceStatus } from "../types"

export const eventsApi = {
    /**
     * List events for an organization
     */
    async list(orgId: string): Promise<Event[]> {
        const response: any = await apiCall(
            apiClient.get<PaginatedResponse<Event>>(`/orgs/${orgId}/events/`)
        )
        const data = response.data || response
        return data.results || []
    },

    /**
     * List all public events (global)
     */
    async listGlobal(): Promise<Event[]> {
        const response: any = await apiCall(
            apiClient.get<PaginatedResponse<Event>>("/events/")
        )
        const data = response.data || response
        return data.results || []
    },

    /**
     * Get event by ID
     */
    async getById(orgId: string, eventId: string): Promise<Event | null> {
        try {
            return await apiCall(apiClient.get<Event>(`/orgs/${orgId}/events/${eventId}/`))
        } catch {
            return null
        }
    },

    /**
     * Create event
     */
    async create(orgId: string, data: Omit<Event, "id" | "created_at">): Promise<Event> {
        return apiCall(apiClient.post<Event>(`/orgs/${orgId}/events/`, data))
    },

    /**
     * Update event
     */
    async update(orgId: string, eventId: string, data: Partial<Event>): Promise<Event> {
        return apiCall(apiClient.patch<Event>(`/orgs/${orgId}/events/${eventId}/`, data))
    },

    /**
     * Delete event
     */
    async delete(orgId: string, eventId: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/events/${eventId}/`)
    },

    /**
     * RSVP to event (attendance)
     */
    async rsvp(orgId: string, eventId: string, status: AttendanceStatus): Promise<void> {
        await apiClient.post(`/events/${eventId}/attendance/`, { status })
    },

    /**
     * Set reminder for event
     */
    async setReminder(orgId: string, eventId: string, remindAt: string): Promise<void> {
        await apiClient.post(`/events/${eventId}/reminder/`, { remind_at: remindAt })
    },
}

export default eventsApi

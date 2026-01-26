// Admin API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { Organization, OrgRequest, AuditLog } from "../types"

export interface AdminStats {
    total_users: number
    total_organizations: number
    active_organizations: number
    pending_requests: number
    total_events: number
    total_announcements: number
    orgs: number
    users: number
    events: number
}

export const adminApi = {
    /**
     * List all organizations (admin only)
     */
    async listOrgs(): Promise<Organization[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<Organization>>("/admin/orgs/")
        )
        return response.results ? response.results : (response as unknown as Organization[])
    },

    /**
     * Get organization by ID (admin only)
     */
    async getOrg(orgId: string): Promise<Organization | null> {
        try {
            return await apiCall(apiClient.get<Organization>(`/admin/orgs/${orgId}/`))
        } catch {
            return null
        }
    },

    /**
     * Update organization (admin only)
     */
    async updateOrg(orgId: string, data: Partial<Organization>): Promise<Organization> {
        return apiCall(apiClient.patch<Organization>(`/admin/orgs/${orgId}/`, data))
    },

    /**
     * List organization requests
     */
    async listOrgRequests(params?: {
        page?: number
        page_size?: number
        status?: string
    }): Promise<OrgRequest[]> {
        const queryParams = new URLSearchParams()
        if (params?.page) queryParams.set("page", params.page.toString())
        if (params?.page_size) queryParams.set("page_size", params.page_size.toString())

        // Map pending to submitted if backend uses submitted
        if (params?.status) {
            // If frontend queries "pending", we might need to send "submitted" 
            // or just let frontend handle the mapping.
            // For now, let's pass it through, but the page.tsx uses "pending".
            queryParams.set("status", params.status === "pending" ? "submitted" : params.status)
        }

        const response = await apiCall(
            apiClient.get<PaginatedResponse<OrgRequest>>(`/admin/org-requests/?${queryParams.toString()}`)
        )

        // Handle both response formats
        if (response && Array.isArray(response.data)) {
            return response.data;
        }
        if (response && Array.isArray(response.results)) {
            return response.results
        }
        return Array.isArray(response) ? response : []
    },

    /**
     * Get organization request by ID
     */
    async getOrgRequest(requestId: string): Promise<OrgRequest | null> {
        try {
            return await apiCall(apiClient.get<OrgRequest>(`/admin/org-requests/${requestId}/`))
        } catch {
            return null
        }
    },

    /**
     * Approve organization request
     */
    async approveOrgRequest(requestId: string): Promise<void> {
        await apiClient.post(`/admin/org-requests/${requestId}/review/`, {
            status: "approved",
        })
    },

    /**
     * Reject organization request
     */
    async rejectOrgRequest(requestId: string, reason?: string): Promise<void> {
        await apiClient.post(`/admin/org-requests/${requestId}/review/`, {
            status: "rejected",
            reason,
        })
    },

    /**
     * Get system-wide statistics
     */
    async getStats(): Promise<AdminStats> {
        return apiCall(apiClient.get<AdminStats>("/admin/stats/"))
    },

    /**
     * Set user as admin
     */
    async setAdmin(userId: string, role: "admin" | "superadmin"): Promise<void> {
        await apiClient.post("/admin/set-admin/", { user_id: userId, role })
    },

    /**
     * Get audit logs
     */
    async getAuditLogs(params?: { action?: string; entity?: string }): Promise<AuditLog[]> {
        const queryParams = new URLSearchParams()
        if (params?.action) queryParams.set("action", params.action)
        if (params?.entity) queryParams.set("entity_type", params.entity)

        const response = await apiCall(
            apiClient.get<PaginatedResponse<AuditLog>>(`/admin/audit-logs/?${queryParams.toString()}`)
        )
        if (response && Array.isArray(response.results)) {
            return response.results
        }
        return Array.isArray(response) ? response : []
    },

    /**
     * Get specific audit log
     */
    async getAuditLog(logId: string): Promise<AuditLog | null> {
        try {
            return await apiCall(apiClient.get<AuditLog>(`/admin/audit-logs/${logId}/`))
        } catch {
            return null
        }
    },
}

export default adminApi

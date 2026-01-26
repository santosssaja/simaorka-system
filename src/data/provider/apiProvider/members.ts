// Members API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { OrganizationMember, OrgApplication } from "../types"

export const membersApi = {
    /**
     * List organization members
     */
    async list(orgId: string): Promise<OrganizationMember[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<OrganizationMember>>(`/members/?organization=${orgId}`)
        )
        return response.results ? response.results : (response as unknown as OrganizationMember[])
    },

    /**
     * Get member by ID
     */
    async getById(memberId: string): Promise<OrganizationMember | null> {
        try {
            return await apiCall(apiClient.get<OrganizationMember>(`/members/${memberId}/`))
        } catch {
            return null
        }
    },

    /**
     * Update member role
     */
    async updateRole(orgId: string, memberId: string, roles: string[]): Promise<void> {
        await apiClient.patch(`/members/${memberId}/`, { roles })
    },

    /**
     * Update member position
     */
    async updatePosition(orgId: string, memberId: string, position: string): Promise<void> {
        await apiClient.patch(`/members/${memberId}/`, { position })
    },

    /**
     * Remove member (kick)
     */
    async kick(orgId: string, memberId: string): Promise<void> {
        await apiClient.delete(`/members/${memberId}/`)
    },

    /**
     * Create member (add directly)
     */
    async create(orgId: string, userId: string, roles: string[]): Promise<OrganizationMember> {
        return apiCall(
            apiClient.post<OrganizationMember>("/members/", {
                organization: orgId,
                user: userId,
                roles,
            })
        )
    },
}

// Applications/Membership Requests API
export const applicationsApi = {
    /**
     * List applications for an organization
     */
    async list(
        orgId: string,
        status?: "pending" | "accepted" | "rejected"
    ): Promise<OrgApplication[]> {
        const params = new URLSearchParams({ organization: orgId })
        if (status) params.set("status", status)

        const response = await apiCall(
            apiClient.get<PaginatedResponse<OrgApplication>>(`/orgs/${orgId}/applications/?${params.toString()}`)
        )
        return response.results ? response.results : (response as unknown as OrgApplication[])
    },

    /**
     * Apply to join organization
     */
    async apply(orgId: string, note?: string): Promise<OrgApplication> {
        return apiCall(
            apiClient.post<OrgApplication>("/org-requests/", {
                organization: orgId,
                note,
            })
        )
    },

    /**
     * Accept application
     */
    async accept(orgId: string, applicationId: string): Promise<void> {
        await apiClient.post(`/org-requests/${applicationId}/accept/`)
    },

    /**
     * Reject application
     */
    async reject(orgId: string, applicationId: string, reason?: string): Promise<void> {
        await apiClient.post(`/org-requests/${applicationId}/reject/`, { reason })
    },

    /**
     * Cancel own application
     */
    async cancel(orgId: string, applicationId: string): Promise<void> {
        await apiClient.delete(`/org-requests/${applicationId}/`)
    },

    /**
     * Get my application status for an org
     */
    async getMyStatus(orgId: string): Promise<OrgApplication | null> {
        try {
            const applications = await this.list(orgId)
            // Get first matching application for current user
            return applications.length > 0 ? applications[0] : null
        } catch {
            return null
        }
    },
}

export default membersApi

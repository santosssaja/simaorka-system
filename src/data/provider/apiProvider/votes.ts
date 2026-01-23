// Votes API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { Vote } from "../types"

export const votesApi = {
    /**
     * List votes for an organization
     */
    async list(orgId: string): Promise<Vote[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<Vote>>(`/orgs/${orgId}/votes/`)
        )
        return response.results ? response.results : (response as unknown as Vote[])
    },

    /**
     * Get vote by ID
     */
    async getById(orgId: string, voteId: string): Promise<Vote | null> {
        try {
            return await apiCall(apiClient.get<Vote>(`/orgs/${orgId}/votes/${voteId}/`))
        } catch {
            return null
        }
    },

    /**
     * Create vote
     */
    async create(
        orgId: string,
        data: Omit<Vote, "id" | "status" | "results">
    ): Promise<Vote> {
        return apiCall(apiClient.post<Vote>(`/orgs/${orgId}/votes/`, data))
    },

    /**
     * Update vote
     */
    async update(orgId: string, voteId: string, data: Partial<Vote>): Promise<Vote> {
        return apiCall(apiClient.patch<Vote>(`/orgs/${orgId}/votes/${voteId}/`, data))
    },

    /**
     * Delete vote
     */
    async delete(orgId: string, voteId: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/votes/${voteId}/`)
    },

    /**
     * Cast vote
     */
    async cast(orgId: string, voteId: string, optionId: string): Promise<void> {
        await apiClient.post(`/orgs/${orgId}/votes/${voteId}/cast/`, { option_id: optionId })
    },

    /**
     * Get vote results
     */
    async getResults(orgId: string, voteId: string): Promise<Record<string, number>> {
        const vote = await this.getById(orgId, voteId)
        return vote?.results || {}
    },
}

export default votesApi

// News API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { NewsPost } from "../types"

export const newsApi = {
    /**
     * List news for an organization
     */
    async list(orgId: string): Promise<NewsPost[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<NewsPost>>(`/orgs/${orgId}/content/news/`)
        )
        return response.results ? response.results : (response as unknown as NewsPost[])
    },

    /**
     * List all public news (global)
     */
    async listPublic(): Promise<NewsPost[]> {
        const response = await apiCall(apiClient.get<PaginatedResponse<NewsPost>>("/news/"))
        return response.results ? response.results : (response as unknown as NewsPost[])
    },

    /**
     * Get news by ID
     */
    async getById(orgId: string, id: string): Promise<NewsPost | null> {
        try {
            return await apiCall(apiClient.get<NewsPost>(`/orgs/${orgId}/content/news/${id}/`))
        } catch {
            return null
        }
    },

    /**
     * Create news post
     */
    async create(
        orgId: string,
        data: Omit<NewsPost, "id" | "created_at">
    ): Promise<NewsPost> {
        return apiCall(apiClient.post<NewsPost>(`/orgs/${orgId}/content/news/`, data))
    },

    /**
     * Update news post
     */
    async update(orgId: string, id: string, data: Partial<NewsPost>): Promise<NewsPost> {
        return apiCall(apiClient.patch<NewsPost>(`/orgs/${orgId}/content/news/${id}/`, data))
    },

    /**
     * Delete news post
     */
    async delete(orgId: string, id: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/content/news/${id}/`)
    },

    /**
     * Upload cover image
     */
    async uploadCover(file: File): Promise<{ cover_url: string }> {
        const formData = new FormData()
        formData.append("file", file)
        return apiCall(
            apiClient.post<{ cover_url: string }>("/uploads/news-cover/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
        )
    },
}

export default newsApi

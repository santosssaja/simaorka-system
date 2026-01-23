// Discussions API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { DiscussionThread, DiscussionPost } from "../types"

export const discussionsApi = {
    /**
     * List discussion threads for an organization
     */
    async listThreads(orgId: string): Promise<DiscussionThread[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<DiscussionThread>>(`/discussions/?organization=${orgId}`)
        )
        return response.results ? response.results : (response as unknown as DiscussionThread[])
    },

    /**
     * Get thread by ID
     */
    async getThread(orgId: string, threadId: string): Promise<DiscussionThread | null> {
        try {
            return await apiCall(apiClient.get<DiscussionThread>(`/discussions/${threadId}/`))
        } catch {
            return null
        }
    },

    /**
     * Get posts in a thread
     */
    async getPosts(orgId: string, threadId: string): Promise<DiscussionPost[]> {
        const response = await apiCall(
            apiClient.get<DiscussionPost[]>(`/discussions/${threadId}/posts/`)
        )
        return response
    },

    /**
     * Create new thread
     */
    async createThread(
        orgId: string,
        data: { title: string; content: string }
    ): Promise<DiscussionThread> {
        return apiCall(
            apiClient.post<DiscussionThread>("/discussions/", {
                organization: orgId,
                ...data,
            })
        )
    },

    /**
     * Create post in thread (reply)
     */
    async createPost(
        orgId: string,
        threadId: string,
        content: string,
        parentId?: string
    ): Promise<DiscussionPost> {
        return apiCall(
            apiClient.post<DiscussionPost>(`/discussions/${threadId}/posts/`, {
                content,
                parent_id: parentId,
            })
        )
    },

    /**
     * Lock thread (admin only)
     */
    async lockThread(orgId: string, threadId: string): Promise<void> {
        await apiClient.patch(`/discussions/${threadId}/`, { is_locked: true })
    },

    /**
     * Unlock thread
     */
    async unlockThread(orgId: string, threadId: string): Promise<void> {
        await apiClient.patch(`/discussions/${threadId}/`, { is_locked: false })
    },

    /**
     * Pin thread
     */
    async pinThread(orgId: string, threadId: string): Promise<void> {
        await apiClient.patch(`/discussions/${threadId}/`, { is_pinned: true })
    },

    /**
     * Delete thread
     */
    async deleteThread(orgId: string, threadId: string): Promise<void> {
        await apiClient.delete(`/discussions/${threadId}/`)
    },
}

export default discussionsApi

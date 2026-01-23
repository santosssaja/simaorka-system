// Chats API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { ChatThread, ChatMessage } from "../types"

export const chatsApi = {
    /**
     * List chat threads for an organization
     */
    async listThreads(orgId: string): Promise<ChatThread[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<ChatThread>>(`/chats/?organization=${orgId}`)
        )
        return response.results ? response.results : (response as unknown as ChatThread[])
    },

    /**
     * Get chat thread by ID
     */
    async getThread(threadId: string): Promise<ChatThread | null> {
        try {
            return await apiCall(apiClient.get<ChatThread>(`/chats/${threadId}/`))
        } catch {
            return null
        }
    },

    /**
     * Get messages in a thread
     */
    async getMessages(threadId: string, before?: string): Promise<ChatMessage[]> {
        const params = before ? `?before=${before}` : ""
        const response = await apiCall(
            apiClient.get<ChatMessage[]>(`/chats/${threadId}/messages/${params}`)
        )
        return response
    },

    /**
     * Send message
     */
    async sendMessage(threadId: string, content: string): Promise<ChatMessage> {
        return apiCall(
            apiClient.post<ChatMessage>(`/chats/${threadId}/send/`, { content })
        )
    },

    /**
     * Create new chat thread
     */
    async createThread(
        orgId: string,
        type: "direct" | "group",
        participantIds: string[],
        name?: string
    ): Promise<ChatThread> {
        return apiCall(
            apiClient.post<ChatThread>("/chats/", {
                organization: orgId,
                type,
                participants: participantIds,
                name,
            })
        )
    },

    /**
     * Delete chat thread
     */
    async deleteThread(threadId: string): Promise<void> {
        await apiClient.delete(`/chats/${threadId}/`)
    },
}

export default chatsApi

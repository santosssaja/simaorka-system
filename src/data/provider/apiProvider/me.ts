// Me API Module - Current user profile and preferences
import { apiClient, apiCall } from "./client"
import type { User, StudentProfile } from "../types"

export interface EmailPreferences {
    announcements: boolean
    events: boolean
    news: boolean
    discussions: boolean
    marketing: boolean
}

export const meApi = {
    /**
     * Get current user info
     */
    async get(): Promise<User | null> {
        try {
            return await apiCall(apiClient.get<User>("/me/"))
        } catch (e) {
            return null
        }
    },

    /**
     * Get current user profile (student info)
     */
    async getProfile(): Promise<StudentProfile | null> {
        try {
            return await apiCall(apiClient.get<StudentProfile>("/me/profile/"))
        } catch {
            return null
        }
    },

    /**
     * Update current user profile
     */
    async updateProfile(data: Partial<StudentProfile>): Promise<StudentProfile> {
        return apiCall(apiClient.patch<StudentProfile>("/me/profile/", data))
    },

    /**
     * Get email preferences
     */
    async getEmailPreferences(): Promise<EmailPreferences> {
        return apiCall(apiClient.get<EmailPreferences>("/me/email-preferences/"))
    },

    /**
     * Update email preferences
     */
    async updateEmailPreferences(data: Partial<EmailPreferences>): Promise<EmailPreferences> {
        return apiCall(apiClient.put<EmailPreferences>("/me/email-preferences/", data))
    },

    /**
     * Update avatar/profile photo
     */
    async updateAvatar(file: File): Promise<{ avatar_url: string }> {
        const formData = new FormData()
        formData.append("file", file)
        return apiCall(
            apiClient.post<{ avatar_url: string }>("/uploads/profile-photo/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
        )
    },

    /**
     * Get current user's organizations
     */
    async getMyOrganizations(): Promise<Array<{
        organization: { id: string; name: string; slug: string; logo_url?: string; description?: string }
        role: string
        position?: string
        is_admin: boolean
    }>> {
        const response: any = await apiCall(apiClient.get("/me/organizations/"))
        const data = response.data || response
        return data.results || data
    },
}

export default meApi

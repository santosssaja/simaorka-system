// Organizations API Module
import { apiClient, apiCall } from "./client"
import type {
    Organization,
    OrganizationMember,
    Event,
    NewsPost,
    PaginatedResponse,
    ListOrganizationsParams
} from "../types"

export const organizationsApi = {
    /**
     * List all public organizations
     */
    async list(params?: ListOrganizationsParams): Promise<Organization[]> {
        const queryParams = new URLSearchParams()
        if (params?.search) queryParams.set("search", params.search)
        if (params?.category) queryParams.set("category", params.category)
        if (params?.faculty) queryParams.set("faculty", params.faculty)
        if (params?.openMember) queryParams.set("is_open_member", "true")
        if (params?.page) queryParams.set("page", params.page.toString())
        if (params?.pageSize) queryParams.set("page_size", params.pageSize.toString())

        const response: any = await apiCall(
            apiClient.get<PaginatedResponse<Organization>>(`/orgs/?${queryParams.toString()}`)
        )
        // Handle both response formats
        if (response && Array.isArray(response.data)) {
            return response.data
        }
        if (response && Array.isArray(response.results)) {
            return response.results
        }
        return []
    },

    /**
     * Get public organizations list (simplified)
     */
    async listPublic(): Promise<Organization[]> {
        const response: any = await apiCall(
            apiClient.get<PaginatedResponse<Organization>>("/orgs/public_list/")
        )
        // Handle both response formats
        if (response && Array.isArray(response.data)) {
            return response.data
        }
        if (response && Array.isArray(response.results)) {
            return response.results
        }
        return []
    },

    /**
     * Get organization by slug
     */
    async getBySlug(slug: string): Promise<Organization | null> {
        try {
            return await apiCall(apiClient.get<Organization>(`/orgs/${slug}/`))
        } catch {
            return null
        }
    },

    /**
     * Get organization by ID
     */
    async getById(orgId: string): Promise<Organization | null> {
        try {
            // Try to find org by ID - backend should support this
            return await apiCall(apiClient.get<Organization>(`/orgs/${orgId}/`))
        } catch {
            return null
        }
    },

    /**
     * Update organization
     */
    async update(orgId: string, data: Partial<Organization>): Promise<Organization> {
        return apiCall(apiClient.patch<Organization>(`/orgs/${orgId}/`, data))
    },

    /**
     * Create organization
     */
    async create(data: Omit<Organization, "id" | "created_at">): Promise<Organization> {
        return apiCall(apiClient.post<Organization>("/orgs/", data))
    },

    /**
     * Delete organization
     */
    async delete(orgId: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/`)
    },

    /**
     * Get organization members
     */
    async getMembers(slug: string): Promise<OrganizationMember[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<OrganizationMember>>(`/orgs/${slug}/members/`)
        )
        return response.results ? response.results : (response as unknown as OrganizationMember[])
    },

    /**
     * Get organization events
     */
    async getEvents(slug: string): Promise<Event[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<Event>>(`/orgs/${slug}/events/`)
        )
        return response.results ? response.results : (response as unknown as Event[])
    },

    /**
     * Get organization news
     */
    async getNews(slug: string): Promise<NewsPost[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<NewsPost>>(`/orgs/${slug}/content/news/`)
        )
        return response.results ? response.results : (response as unknown as NewsPost[])
    },

    /**
     * Apply to join organization
     */
    async apply(slug: string, note?: string): Promise<void> {
        // User requested snippet uses empty body if no extra data
        // But our API might support 'note'. We'll send it if provided.
        // If not, sending empty object {} is safer than { note: undefined } if backend validation is strict.
        const body = note ? { note } : {}
        await apiClient.post(`/orgs/${slug}/apply/`, body)
    },

    /**
     * Update organization logo
     */
    async updateLogo(orgId: string, file: File): Promise<{ logo_url: string }> {
        const formData = new FormData()
        formData.append("file", file)
        return apiCall(
            apiClient.post<{ logo_url: string }>("/uploads/org-logo/", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
        )
    },
}

export default organizationsApi

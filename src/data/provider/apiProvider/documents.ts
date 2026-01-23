// Documents API Module
import { apiClient, apiCall, PaginatedResponse } from "./client"
import type { OrgDocument, DocumentVersion } from "../types"

export const documentsApi = {
    /**
     * List documents for an organization
     */
    async list(orgId: string): Promise<OrgDocument[]> {
        const response = await apiCall(
            apiClient.get<PaginatedResponse<OrgDocument>>(`/orgs/${orgId}/documents/`)
        )
        return response.results ? response.results : (response as unknown as OrgDocument[])
    },

    /**
     * Get document by ID
     */
    async getById(orgId: string, docId: string): Promise<OrgDocument | null> {
        try {
            return await apiCall(apiClient.get<OrgDocument>(`/orgs/${orgId}/documents/${docId}/`))
        } catch {
            return null
        }
    },

    /**
     * Upload new document
     */
    async upload(
        orgId: string,
        data: Omit<OrgDocument, "id" | "created_at">,
        file?: File
    ): Promise<OrgDocument> {
        if (file) {
            const formData = new FormData()
            formData.append("file", file)
            formData.append("title", data.title)
            formData.append("access_level", data.access_level)
            if (data.required_roles) {
                formData.append("required_roles", JSON.stringify(data.required_roles))
            }
            return apiCall(
                apiClient.post<OrgDocument>(`/orgs/${orgId}/documents/`, formData, {
                    headers: { "Content-Type": "multipart/form-data" },
                })
            )
        }
        return apiCall(apiClient.post<OrgDocument>(`/orgs/${orgId}/documents/`, data))
    },

    /**
     * Upload new version of document
     */
    async uploadVersion(orgId: string, docId: string, file: File): Promise<DocumentVersion> {
        const formData = new FormData()
        formData.append("file", file)
        return apiCall(
            apiClient.post<DocumentVersion>(`/orgs/${orgId}/documents/${docId}/upload/`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            })
        )
    },

    /**
     * Delete document
     */
    async delete(orgId: string, docId: string): Promise<void> {
        await apiClient.delete(`/orgs/${orgId}/documents/${docId}/`)
    },

    /**
     * Get signed URL for download
     */
    async getSignedUrl(orgId: string, docId: string): Promise<string> {
        const response = await apiCall(
            apiClient.get<{ url: string }>(`/orgs/${orgId}/documents/${docId}/download/`)
        )
        return response.url
    },

    /**
     * Get document versions
     */
    async getVersions(orgId: string, docId: string): Promise<DocumentVersion[]> {
        const response = await apiCall(
            apiClient.get<DocumentVersion[]>(`/orgs/${orgId}/documents/${docId}/versions/`)
        )
        return response
    },

    /**
     * Update document metadata
     */
    async update(orgId: string, docId: string, data: Partial<OrgDocument>): Promise<OrgDocument> {
        return apiCall(apiClient.patch<OrgDocument>(`/orgs/${orgId}/documents/${docId}/`, data))
    },
}

export default documentsApi

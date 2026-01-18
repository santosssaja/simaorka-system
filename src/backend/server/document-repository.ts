import { OrgDocument } from "../interfaces/types"
import { DocumentRepository } from "../interfaces/repositories"
import { API_URL } from "@/lib/config"

export class ServerDocumentRepository implements DocumentRepository {
    async list(orgId: string): Promise<OrgDocument[]> {
        try {
            const res = await fetch(`${API_URL}/organizations/${orgId}/documents`)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }

    async upload(doc: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument> {
        const formData = new FormData()
        formData.append("title", doc.title)
        formData.append("url", doc.url)
        formData.append("type", doc.type)
        if (doc.size_bytes) formData.append("size_bytes", doc.size_bytes.toString())
        if (doc.uploaded_by) formData.append("uploaded_by", doc.uploaded_by)
        formData.append("organization_id", doc.organization_id)

        if (file) {
            formData.append("file", file)
        }

        const res = await fetch(`${API_URL}/documents`, {
            method: 'POST',
            body: formData
        })

        if (!res.ok) throw new Error("Failed to upload document")
        return await res.json()
    }

    async delete(id: string): Promise<void> {
        await fetch(`${API_URL}/documents/${id}`, { method: 'DELETE' })
    }
}

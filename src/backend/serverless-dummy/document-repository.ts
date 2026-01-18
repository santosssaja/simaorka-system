import { OrgDocument } from "../interfaces/types"
import { DocumentRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from 'uuid'

const MOCK_DOCS: OrgDocument[] = [
    {
        id: "doc-1",
        organization_id: "org-1",
        title: "AD/ART 2024",
        url: "#",
        type: "file",
        size_bytes: 1024 * 1024 * 2.5, // 2.5MB
        created_at: new Date().toISOString()
    },
    {
        id: "doc-2",
        organization_id: "org-1",
        title: "Link Pendaftaran",
        url: "https://forms.google.com/...",
        type: "link",
        created_at: new Date(Date.now() - 86400000).toISOString()
    }
]

export class DummyDocumentRepository implements DocumentRepository {
    async list(orgId: string): Promise<OrgDocument[]> {
        return MOCK_DOCS
    }

    async upload(doc: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument> {
        const newDoc: OrgDocument = {
            ...doc,
            id: uuidv4(),
            created_at: new Date().toISOString()
        }
        MOCK_DOCS.unshift(newDoc)
        return newDoc
    }

    async delete(id: string): Promise<void> {
        const index = MOCK_DOCS.findIndex(d => d.id === id)
        if (index > -1) {
            MOCK_DOCS.splice(index, 1)
        }
    }
}

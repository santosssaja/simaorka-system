// Dummy data for documents
import type { OrgDocument, DocumentVersion } from "../../types"

export const mockDocuments: OrgDocument[] = [
    {
        id: "doc-1",
        organization_id: "org-hmif",
        title: "AD/ART HMIF 2026",
        type: "file",
        url: "/documents/adart-hmif-2026.pdf",
        size_bytes: 524288,
        access_level: "all_members",
        uploaded_by: "user-1",
        created_at: "2026-01-01T00:00:00Z",
        versions: [
            {
                id: "ver-1",
                document_id: "doc-1",
                version: 1,
                url: "/documents/adart-hmif-2026-v1.pdf",
                uploaded_by: "user-1",
                created_at: "2025-12-15T00:00:00Z",
            },
            {
                id: "ver-2",
                document_id: "doc-1",
                version: 2,
                url: "/documents/adart-hmif-2026.pdf",
                uploaded_by: "user-1",
                created_at: "2026-01-01T00:00:00Z",
            },
        ],
    },
    {
        id: "doc-2",
        organization_id: "org-hmif",
        title: "Proposal Hackathon 2026",
        type: "file",
        url: "/documents/proposal-hackathon-2026.pdf",
        size_bytes: 1048576,
        access_level: "admin",
        uploaded_by: "user-2",
        created_at: "2026-01-15T10:00:00Z",
    },
    {
        id: "doc-3",
        organization_id: "org-hmif",
        title: "Template Surat Izin Kegiatan",
        type: "file",
        url: "/documents/template-surat-izin.docx",
        size_bytes: 102400,
        access_level: "all_members",
        uploaded_by: "user-1",
        created_at: "2026-01-05T08:00:00Z",
    },
    {
        id: "doc-4",
        organization_id: "org-hmif",
        title: "Google Drive Folder HMIF",
        type: "link",
        url: "https://drive.google.com/drive/folders/example",
        access_level: "all_members",
        uploaded_by: "user-1",
        created_at: "2025-08-01T00:00:00Z",
    },
    {
        id: "doc-5",
        organization_id: "org-bem",
        title: "Laporan Keuangan Januari 2026",
        type: "file",
        url: "/documents/laporan-keuangan-jan-2026.xlsx",
        size_bytes: 256000,
        access_level: "admin_only",
        required_roles: ["treasurer", "ketua"],
        uploaded_by: "user-3",
        created_at: "2026-01-20T12:00:00Z",
    },
    {
        id: "doc-6",
        organization_id: "org-bem",
        title: "Struktur Organisasi BEM",
        type: "file",
        url: "/documents/struktur-organisasi-bem.pdf",
        size_bytes: 204800,
        access_level: "all_members",
        uploaded_by: "user-3",
        created_at: "2025-09-01T00:00:00Z",
    },
    {
        id: "doc-7",
        organization_id: "org-robotika",
        title: "Dokumentasi Teknis Robot v3",
        type: "file",
        url: "/documents/robot-v3-docs.pdf",
        size_bytes: 3145728,
        access_level: "role_based",
        required_roles: ["anggota_teknis", "ketua"],
        uploaded_by: "user-4",
        created_at: "2026-01-10T14:00:00Z",
    },
    {
        id: "doc-8",
        organization_id: "org-robotika",
        title: "Panduan Arduino untuk Pemula",
        type: "link",
        url: "https://www.arduino.cc/en/Guide",
        access_level: "all_members",
        uploaded_by: "user-5",
        created_at: "2025-10-15T00:00:00Z",
    },
]

// Helper functions
export function getDocumentsByOrgId(orgId: string): OrgDocument[] {
    return mockDocuments.filter((d) => d.organization_id === orgId)
}

export function getDocumentById(id: string): OrgDocument | undefined {
    return mockDocuments.find((d) => d.id === id)
}

export function getDocumentVersions(documentId: string): DocumentVersion[] {
    const doc = mockDocuments.find((d) => d.id === documentId)
    return doc?.versions || []
}

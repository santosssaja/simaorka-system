import { Backend } from "@/backend"
import { DocumentList } from "@/components/dashboard/documents/document-list"
import { UploadDocumentDialog } from "@/components/dashboard/documents/upload-dialog"
import { Separator } from "@/components/shared/ui/separator"

interface PageProps {
    params: { slug: string }
}

export default async function OrgDocumentsPage({ params }: PageProps) {
    const { slug } = params
    const org = await Backend.organizations.getBySlug(slug)

    if (!org) {
        return <div>Organization not found</div>
    }

    const documents = await Backend.documents.list(org.id)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Documents</h3>
                    <p className="text-sm text-muted-foreground">
                        Manage organization files and external links.
                    </p>
                </div>
                <UploadDocumentDialog orgId={org.id} />
            </div>
            <Separator />

            <DocumentList documents={documents} />
        </div>
    )
}

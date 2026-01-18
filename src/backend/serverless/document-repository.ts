import { createClient } from "@/lib/supabase/client"
import { OrgDocument } from "../interfaces/types"
import { DocumentRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from 'uuid'

export class SupabaseDocumentRepository implements DocumentRepository {
    private supabase = createClient()

    async list(orgId: string): Promise<OrgDocument[]> {
        const { data, error } = await this.supabase
            .from("org_documents")
            .select("*")
            .eq("organization_id", orgId)
            .order("created_at", { ascending: false })

        if (error) return []
        return data as OrgDocument[]
    }

    async upload(doc: Omit<OrgDocument, "id" | "created_at">, file?: File): Promise<OrgDocument> {
        let finalUrl = doc.url

        if (doc.type === 'file' && file) {
            const fileName = `${doc.organization_id}/${uuidv4()}-${file.name}`
            const { data: uploadData, error: uploadError } = await this.supabase.storage
                .from("documents")
                .upload(fileName, file)

            if (uploadError) throw uploadError

            const { data: { publicUrl } } = this.supabase.storage.from("documents").getPublicUrl(fileName)
            finalUrl = publicUrl
        }

        const { data, error } = await this.supabase
            .from("org_documents")
            .insert({
                ...doc,
                url: finalUrl
            })
            .select()
            .single()

        if (error) throw error
        return data as OrgDocument
    }

    async delete(id: string): Promise<void> {
        // Ideally we fetch the doc first to delete storage, but for now just delete record
        await this.supabase.from("org_documents").delete().eq("id", id)
    }
}

import { createClient } from "@/lib/supabase/client"
import { NewsPost } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

export class SupabaseNewsRepository implements NewsRepository {
    private supabase = createClient()

    async getById(id: string): Promise<NewsPost | null> {
        const { data, error } = await this.supabase.from("news").select("*").eq("id", id).single()

        if (error) return null
        return data as NewsPost
    }

    async getBySlug(slug: string): Promise<NewsPost | null> {
        const { data, error } = await this.supabase.from("news").select("*").eq("slug", slug).single()

        if (error) return null
        return data as NewsPost
    }

    async list(orgId?: string): Promise<NewsPost[]> {
        let query = this.supabase.from("news").select("*").order("published_at", { ascending: false })

        if (orgId) {
            query = query.eq("organization_id", orgId)
        }

        const { data, error } = await query
        if (error) return []
        return data as NewsPost[]
    }

    async create(article: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost> {
        const { data, error } = await this.supabase.from("news").insert(article).select().single()
        if (error) throw error
        return data as NewsPost
    }
}

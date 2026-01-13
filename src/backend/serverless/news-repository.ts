import { createServerClient } from "@/lib/supabase/server"
import { NewsPost } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

export class SupabaseNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsPost | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").select("*").eq("id", id).single()

        if (error) return null
        return data as NewsPost
    }

    async getBySlug(slug: string): Promise<NewsPost | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").select("*").eq("slug", slug).single()

        if (error) return null
        return data as NewsPost
    }

    async list(orgId?: string): Promise<NewsPost[]> {
        const supabase = await createServerClient()
        let query = supabase.from("news").select("*").order("published_at", { ascending: false })

        if (orgId) {
            query = query.eq("organization_id", orgId)
        }

        const { data, error } = await query
        if (error) return []
        return data as NewsPost[]
    }

    async create(article: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").insert(article).select().single()
        if (error) throw error
        return data as NewsPost
    }
}


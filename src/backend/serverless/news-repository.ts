import { createServerClient } from "@/lib/supabase/server"
import { NewsArticle } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

export class SupabaseNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsArticle | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").select("*").eq("id", id).single()

        if (error) return null
        return data as NewsArticle
    }

    async getBySlug(slug: string): Promise<NewsArticle | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").select("*").eq("slug", slug).single()

        if (error) return null
        return data as NewsArticle
    }

    async list(): Promise<NewsArticle[]> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").select("*").order("date", { ascending: false })
        if (error) return []
        return data as NewsArticle[]
    }

    async create(article: Omit<NewsArticle, "id">): Promise<NewsArticle> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("news").insert(article).select().single()
        if (error) throw error
        return data as NewsArticle
    }
}

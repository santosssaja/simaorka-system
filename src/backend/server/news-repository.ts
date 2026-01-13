import { NewsPost } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

const API_URL = process.env.API_URL || "http://localhost:8000"

export class ServerNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsPost | null> {
        try {
            const res = await fetch(`${API_URL}/news/${id}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async getBySlug(slug: string): Promise<NewsPost | null> {
        try {
            const res = await fetch(`${API_URL}/news/slug/${slug}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async list(orgId?: string): Promise<NewsPost[]> {
        try {
            const url = orgId ? `${API_URL}/news?organization_id=${orgId}` : `${API_URL}/news`
            const res = await fetch(url)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }

    async create(article: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost> {
        const res = await fetch(`${API_URL}/news`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(article),
        })
        if (!res.ok) throw new Error("Failed to create news")
        return await res.json()
    }
}


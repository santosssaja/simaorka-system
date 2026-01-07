import { NewsArticle } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

const API_URL = process.env.API_URL || "http://localhost:8000"

export class ServerNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsArticle | null> {
        try {
            const res = await fetch(`${API_URL}/news/${id}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async getBySlug(slug: string): Promise<NewsArticle | null> {
        try {
            const res = await fetch(`${API_URL}/news/slug/${slug}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async list(): Promise<NewsArticle[]> {
        try {
            const res = await fetch(`${API_URL}/news`)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }

    async create(article: Omit<NewsArticle, "id">): Promise<NewsArticle> {
        const res = await fetch(`${API_URL}/news`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(article),
        })
        if (!res.ok) throw new Error("Failed to create news")
        return await res.json()
    }
}

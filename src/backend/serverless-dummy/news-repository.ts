import { NewsPost } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from "uuid"

const newsData: NewsPost[] = [
    {
        id: "1",
        organization_id: "1",
        title: "Robotika Wins National Contest",
        slug: "robotika-wins-national-contest",
        summary: "Our team won the 1st place in National Robotics Contest 2024.",
        content: "Detailed content about the victory...",
        status: "published",
        published_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        cover_image_url: "/placeholder-news.jpg",
        author_name: "John Doe"
    }
]

export class DummyNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsPost | null> {
        return newsData.find(n => n.id === id) || null
    }

    async getBySlug(slug: string): Promise<NewsPost | null> {
        return newsData.find(n => n.slug === slug) || null
    }

    async list(orgId?: string): Promise<NewsPost[]> {
        if (orgId) {
            return newsData.filter(n => n.organization_id === orgId)
        }
        return newsData
    }

    async create(article: Omit<NewsPost, "id" | "created_at">): Promise<NewsPost> {
        const newPost: NewsPost = {
            id: uuidv4(),
            created_at: new Date().toISOString(),
            ...article
        }
        newsData.push(newPost)
        return newPost
    }
}

import { NewsArticle } from "../interfaces/types"
import { NewsRepository } from "../interfaces/repositories"

const newsArticles: NewsArticle[] = [
    {
        id: "1",
        slug: "robotika-juara-kompetisi",
        title: "Tim Robotika Juara Kompetisi Nasional",
        excerpt: "Prestasi gemilang tim robotika di kompetisi nasional",
        content: "Tim Robotika UGM berhasil meraih juara 1...",
        image: "/robotics-competition-winner.png",
        category: "Prestasi",
        views: 1234,
        date: new Date("2024-02-01").toISOString(),
        organization: "Robotika UGM",
        comments: 0,
        author: "Admin",
        authorRole: "Admin",
    },
]

export class DummyNewsRepository implements NewsRepository {
    async getById(id: string): Promise<NewsArticle | null> {
        return newsArticles.find((a) => a.id === id) || null
    }

    async getBySlug(slug: string): Promise<NewsArticle | null> {
        return newsArticles.find((a) => a.slug === slug) || null
    }

    async list(): Promise<NewsArticle[]> {
        return newsArticles
    }

    async create(article: Omit<NewsArticle, "id">): Promise<NewsArticle> {
        const newId = (newsArticles.length + 1).toString()
        const newArticle = { ...article, id: newId }
        newsArticles.push(newArticle)
        return newArticle
    }
}

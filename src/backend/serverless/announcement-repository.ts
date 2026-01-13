import { Announcement } from "../interfaces/types"
import { AnnouncementRepository } from "../interfaces/repositories"

export class SupabaseAnnouncementRepository implements AnnouncementRepository {
    async getById(id: string): Promise<Announcement | null> {
        return null
    }
    async list(orgId?: string): Promise<Announcement[]> {
        return []
    }
    async create(announcement: Omit<Announcement, "id" | "created_at">): Promise<Announcement> {
        throw new Error("Not implemented")
    }
}

import { Announcement } from "../interfaces/types"
import { AnnouncementRepository } from "../interfaces/repositories"

export class SupabaseAnnouncementRepository implements AnnouncementRepository {
    async getById(id: string): Promise<Announcement | null> {
        return null
    }
    async list(): Promise<Announcement[]> {
        return []
    }
    async create(announcement: Omit<Announcement, "id">): Promise<Announcement> {
        throw new Error("Not implemented")
    }
}

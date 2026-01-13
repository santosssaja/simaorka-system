import { Announcement } from "../interfaces/types"
import { AnnouncementRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from "uuid"

const announcementData: Announcement[] = [
    {
        id: "1",
        organization_id: "1",
        title: "Welcome to Robotika!",
        content: "We are glad to have you here.",
        is_pinned: true,
        created_at: new Date().toISOString(),
        author_name: "Admin"
    }
]

export class DummyAnnouncementRepository implements AnnouncementRepository {
    async getById(id: string): Promise<Announcement | null> {
        return announcementData.find(a => a.id === id) || null
    }

    async list(orgId?: string): Promise<Announcement[]> {
        if (orgId) {
            return announcementData.filter(a => a.organization_id === orgId)
        }
        return announcementData
    }

    async create(announcement: Omit<Announcement, "id" | "created_at">): Promise<Announcement> {
        const newAnnouncement: Announcement = {
            id: uuidv4(),
            created_at: new Date().toISOString(),
            ...announcement
        }
        announcementData.push(newAnnouncement)
        return newAnnouncement
    }
}

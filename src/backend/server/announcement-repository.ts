import { Announcement } from "../interfaces/types"
import { AnnouncementRepository } from "../interfaces/repositories"
import { API_URL } from "@/lib/config"

export class ServerAnnouncementRepository implements AnnouncementRepository {
    async getById(id: string): Promise<Announcement | null> {
        try {
            const res = await fetch(`${API_URL}/announcements/${id}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }
    async list(orgId?: string): Promise<Announcement[]> {
        const url = orgId
            ? `${API_URL}/announcements?organization_id=${orgId}`
            : `${API_URL}/announcements`

        try {
            const res = await fetch(url)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }
    async create(announcement: Omit<Announcement, "id" | "created_at">): Promise<Announcement> {
        const res = await fetch(`${API_URL}/announcements`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(announcement)
        })
        if (!res.ok) throw new Error("Failed to create announcement")
        return await res.json()
    }
}

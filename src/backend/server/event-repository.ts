import { Event } from "../interfaces/types"
import { EventRepository } from "../interfaces/repositories"

const API_URL = process.env.API_URL || "http://localhost:8000"

export class ServerEventRepository implements EventRepository {
    async getById(id: string): Promise<Event | null> {
        try {
            const res = await fetch(`${API_URL}/events/${id}`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async list(): Promise<Event[]> {
        try {
            const res = await fetch(`${API_URL}/events`)
            if (!res.ok) return []
            return await res.json()
        } catch {
            return []
        }
    }

    async create(event: Omit<Event, "id">): Promise<Event> {
        const res = await fetch(`${API_URL}/events`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(event),
        })
        if (!res.ok) throw new Error("Failed to create event")
        return await res.json()
    }
}

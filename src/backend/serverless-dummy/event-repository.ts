import { Event } from "../interfaces/types"
import { EventRepository } from "../interfaces/repositories"
import { v4 as uuidv4 } from "uuid"

const eventsData: Event[] = [
    {
        id: "1",
        organization_id: "1",
        title: "Robotics Workshop",
        description: "Learn basic robotics.",
        start_at: new Date().toISOString(),
        end_at: new Date(new Date().setHours(new Date().getHours() + 2)).toISOString(),
        location: "Hall A",
        is_public: true,
        max_attendees: 50,
        attendees_count: 10,
        my_attendance: 'interested'
    }
]

export class DummyEventRepository implements EventRepository {
    async getById(id: string): Promise<Event | null> {
        return eventsData.find(e => e.id === id) || null
    }

    async list(orgId?: string): Promise<Event[]> {
        if (orgId) {
            return eventsData.filter(e => e.organization_id === orgId)
        }
        return eventsData
    }

    async create(event: Omit<Event, "id">): Promise<Event> {
        const newEvent: Event = {
            id: uuidv4(),
            ...event
        }
        eventsData.push(newEvent)
        return newEvent
    }
}

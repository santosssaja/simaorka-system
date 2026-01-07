import { Event } from "../interfaces/types"
import { EventRepository } from "../interfaces/repositories"

const eventsData: Event[] = [
    {
        id: "1",
        title: "Workshop Arduino Dasar",
        description: "Belajar dasar-dasar Arduino untuk pemula",
        location: "Lab Robotika",
        date: new Date("2024-02-15T10:00:00").toISOString(),
        time: "10:00 - 15:00",
        organization: "Robotika UGM",
        participants: 45,
        maxParticipants: 50,
        type: "Workshop",
    },
    {
        id: "2",
        title: "Rapat Koordinasi BEM",
        description: "Rapat rutin koordinasi pengurus BEM",
        location: "Ruang Rapat FT",
        date: new Date("2024-02-20T14:00:00").toISOString(),
        time: "14:00 - 16:00",
        organization: "BEM Fakultas Teknik",
        participants: 25,
        maxParticipants: 30,
        type: "Rapat",
    },
]

export class DummyEventRepository implements EventRepository {
    async getById(id: string): Promise<Event | null> {
        return eventsData.find((e) => e.id === id) || null
    }

    async list(): Promise<Event[]> {
        return eventsData
    }

    async create(event: Omit<Event, "id">): Promise<Event> {
        const newId = (eventsData.length + 1).toString()
        const newEvent = { ...event, id: newId }
        eventsData.push(newEvent)
        return newEvent
    }
}

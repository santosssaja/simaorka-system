import { createServerClient } from "@/lib/supabase/server"
import { Event } from "../interfaces/types"
import { EventRepository } from "../interfaces/repositories"

export class SupabaseEventRepository implements EventRepository {
    async getById(id: string): Promise<Event | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("events").select("*").eq("id", id).single()
        if (error) return null
        return data as Event
    }

    async list(orgId?: string): Promise<Event[]> {
        const supabase = await createServerClient()
        let query = supabase.from("events").select("*").order("start_at", { ascending: true })

        if (orgId) {
            query = query.eq("organization_id", orgId)
        }

        const { data, error } = await query
        if (error) return []
        return data as Event[]
    }

    async create(event: Omit<Event, "id">): Promise<Event> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("events").insert(event).select().single()
        if (error) throw error
        return data as Event
    }
}

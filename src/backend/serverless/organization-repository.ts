import { createServerClient } from "@/lib/supabase/server"
import { Organization } from "../interfaces/types"
import { OrganizationRepository } from "../interfaces/repositories"

export class SupabaseOrganizationRepository implements OrganizationRepository {
    async getById(id: string): Promise<Organization | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase
            .from("organizations")
            .select("*")
            .eq("id", id)
            .single()

        if (error) return null
        return data as Organization
    }

    async list(): Promise<Organization[]> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("organizations").select("*")
        if (error) return []
        return data as Organization[]
    }

    async getBySlug(slug: string): Promise<Organization | null> {
        const supabase = await createServerClient()
        const { data, error } = await supabase
            .from("organizations")
            .select("*")
            .eq("slug", slug)
            .single()

        if (error) return null
        return data as Organization
    }

    async getMembers(orgId: string): Promise<any[]> {
        const supabase = await createServerClient()
        const { data, error } = await supabase
            .from("organization_members")
            .select("*, user:users(*)")
            .eq("organization_id", orgId)

        if (error) return []
        return data || []
    }

    async create(org: Omit<Organization, "id" | "created_at" | "slug">): Promise<Organization> {
        const supabase = await createServerClient()
        const { data, error } = await supabase.from("organizations").insert(org).select().single()
        if (error) throw error
        return data as Organization
    }
}

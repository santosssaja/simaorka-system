import { User } from "../interfaces/types"
import { createServerClient } from "@/lib/supabase/server"
import { AuthRepository } from "../interfaces/repositories"

export class SupabaseAuthRepository implements AuthRepository {
    async getUser(): Promise<User | null> {
        const supabase = await createServerClient()
        const {
            data: { user },
        } = await supabase.auth.getUser()

        if (!user) return null

        // Fetch profile
        const { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single()

        return {
            id: user.id,
            email: user.email || "",
            full_name: profile?.full_name,
            avatar_url: profile?.avatar_url,
            role: profile?.role,
            is_active: true, // Default to true for now
        }
    }

    async signIn(): Promise<void> {
        // This is usually handled client-side or via redirects, 
        // but we can implement specific logic here if needed.
    }

    async signOut(): Promise<void> {
        const supabase = await createServerClient()
        await supabase.auth.signOut()
    }
}

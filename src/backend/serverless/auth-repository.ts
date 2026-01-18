import { AuthRepository } from "../interfaces/repositories"
import { User, SignUpInput } from "../interfaces/types"
import { createClient } from "@/lib/supabase/client"

export class SupabaseAuthRepository implements AuthRepository {
    private supabase = createClient()

    async getUser(): Promise<User | null> {
        const { data: { user } } = await this.supabase.auth.getUser()
        if (!user) return null

        return {
            id: user.id,
            email: user.email!,
            full_name: user.user_metadata?.full_name,
            avatar_url: user.user_metadata?.avatar_url,
            is_active: true,
            role: user.user_metadata?.role
        }
    }

    async signIn(email?: string, password?: string): Promise<void> {
        if (!email || !password) throw new Error("Email and password required")
        const { error } = await this.supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
    }

    async signInWithOAuth(provider: string): Promise<void> {
        const { error } = await this.supabase.auth.signInWithOAuth({
            provider: provider as any,
            options: {
                redirectTo: `${window.location.origin}/auth/callback`
            }
        })
        if (error) throw error
    }

    async signUp(data: SignUpInput): Promise<void> {
        const { error } = await this.supabase.auth.signUp({
            email: data.email,
            password: data.password,
            options: {
                emailRedirectTo: process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || `${window.location.origin}/dashboard`,
                data: {
                    full_name: data.full_name,
                    nim: data.nim,
                    faculty: data.faculty,
                    major: data.major,
                    entry_year: data.entry_year,
                },
            },
        })
        if (error) throw error
    }

    async signOut(): Promise<void> {
        await this.supabase.auth.signOut()
    }
}

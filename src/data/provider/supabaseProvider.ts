import { createClient } from "@/lib/supabase/client"
import { DummyProvider } from "./dummyProvider"
import { DataProvider } from "./interface"
import { User, AuthLoginRequest, AuthRegisterRequest, AuthLoginResponse } from "./types"
import { web3Api } from "./apiProvider/web3"

export class SupabaseProvider extends DummyProvider implements DataProvider {
    constructor() {
        super()
        console.log("[SupabaseProvider] Initialized with real Auth and Dummy Data fallback")

        // Helper to map Supabase user to our User type
        const mapUser = (u: any): User => {
            return {
                id: u.id,
                email: u.email || "",
                full_name: u.user_metadata?.full_name || u.email,
                avatar_url: u.user_metadata?.avatar_url,
                role: u.user_metadata?.role || "user",
                is_active: true,
            }
        }

        // Override Auth module
        this.auth = {
            async loginGoogle(token?: string): Promise<void | AuthLoginResponse> {
                const supabase = createClient()
                if (!supabase) throw new Error("Supabase is not configured")

                // If token is provided, we might be handling a manual exchange if needed,
                // but standard Supabase OAuth just needs the initial call.
                // For this refactor, we just ignore token for initiate, 
                // but if we were strictly following the "callback" pattern, we might use it.
                // However, Supabase handles callback on its own /auth/callback route usually.
                if (token) {
                    console.log("Supabase provider received token manual exchange request (not implemented standardly)")
                }

                const { error } = await supabase.auth.signInWithOAuth({
                    provider: "google",
                    options: {
                        redirectTo: `${window.location.origin}/auth/callback`,
                    },
                })
                if (error) throw error
            },

            async loginWithRole(): Promise<void> {
                throw new Error("Login with role is not supported in Supabase mode. Use real login.")
            },

            async login(data: AuthLoginRequest): Promise<AuthLoginResponse> {
                const supabase = createClient()
                if (!supabase) throw new Error("Supabase is not configured")

                const { data: res, error } = await supabase.auth.signInWithPassword({
                    email: data.email,
                    password: data.password,
                })

                if (error) throw error
                if (!res.user || !res.session) throw new Error("Login failed - no session")

                return {
                    access_token: res.session.access_token,
                    refresh_token: res.session.refresh_token,
                    user: mapUser(res.user),
                }
            },

            async register(data: AuthRegisterRequest): Promise<AuthLoginResponse> {
                const supabase = createClient()
                if (!supabase) throw new Error("Supabase is not configured")

                const { data: res, error } = await supabase.auth.signUp({
                    email: data.email,
                    password: data.password,
                    options: {
                        data: {
                            full_name: data.full_name,
                            nim: data.nim,
                        },
                    },
                })

                if (error) throw error
                if (!res.user) throw new Error("Registration failed")

                // Start session if auto-confirm is on, otherwise user might be null or session null
                if (res.session) {
                    return {
                        access_token: res.session.access_token,
                        refresh_token: res.session.refresh_token,
                        user: mapUser(res.user),
                    }
                }

                // If email confirmation is required, session might be null.
                // We return empty token or handle it. Interface says string.
                // We'll throw info error or return placeholder.
                // But for "basic" impl, assuming auto-confirm or just return what we have.
                return {
                    access_token: "",
                    user: mapUser(res.user),
                }
            },

            async logout(): Promise<void> {
                const supabase = createClient()
                if (supabase) await supabase.auth.signOut()
            },

            async getSession(): Promise<{ user: User } | null> {
                const supabase = createClient()
                if (!supabase) return null

                const { data: { session } } = await supabase.auth.getSession()
                if (!session?.user) return null

                return { user: mapUser(session.user) }
            },
        }

        // Override Me module (partial)
        // We keep DummyProvider's other methods (getProfile, getMyOrganizations) 
        // but get() should return the real user
        this.me = {
            ...this.me,
            async get(): Promise<User | null> {
                const supabase = createClient()
                if (!supabase) return null

                const { data: { user } } = await supabase.auth.getUser()
                if (!user) return null

                return mapUser(user)
            }
        }
    }
}

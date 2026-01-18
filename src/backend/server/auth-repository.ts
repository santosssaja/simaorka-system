import { AuthRepository } from "../interfaces/repositories"
import { User, SignUpInput } from "../interfaces/types"

import { API_URL } from "@/lib/config"

export class ServerAuthRepository implements AuthRepository {
    async getUser(): Promise<User | null> {
        try {
            const res = await fetch(`${API_URL}/auth/me`)
            if (!res.ok) return null
            return await res.json()
        } catch {
            return null
        }
    }

    async signIn(email?: string, password?: string): Promise<void> {
        // Implement standard login (fetch)
        await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
    }

    async signInWithOAuth(provider: string): Promise<void> {
        if (typeof window !== 'undefined') {
            window.location.href = `${API_URL}/auth/${provider}`
        }
    }

    async signUp(data: SignUpInput): Promise<void> {
        await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
    }

    async signOut(): Promise<void> {
        await fetch(`${API_URL}/auth/logout`, { method: 'POST' })
    }
}

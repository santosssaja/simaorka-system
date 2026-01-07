import { AuthRepository } from "../interfaces/repositories"
import { User } from "../interfaces/types"

const API_URL = process.env.API_URL || "http://localhost:8000"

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

    async signIn(): Promise<void> {
        // Implement sign in call
    }

    async signOut(): Promise<void> {
        // Implement sign out call
    }
}

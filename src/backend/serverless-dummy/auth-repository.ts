import { AuthRepository } from "../interfaces/repositories"
import { User, SignUpInput } from "../interfaces/types"

export class DummyAuthRepository implements AuthRepository {
    async getUser(): Promise<User | null> {
        // Mock user
        return {
            id: "dummy-user-123",
            email: "user@simaorka.id",
            full_name: "Mahasiswa Dummy",
            is_active: true,
            role: "member"
        }
    }

    async signIn(email?: string, password?: string): Promise<void> {
        // Simulate immediate success
        return Promise.resolve()
    }

    async signInWithOAuth(provider: string): Promise<void> {
        // Simulate immediate redirect to dashboard
        if (typeof window !== 'undefined') {
            window.location.href = "/dashboard"
        }
    }

    async signUp(data: SignUpInput): Promise<void> {
        return Promise.resolve()
    }

    async signOut(): Promise<void> {
        if (typeof window !== 'undefined') {
            window.location.href = "/"
        }
    }
}

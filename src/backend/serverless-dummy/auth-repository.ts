import { cookies } from "next/headers"
import { AuthRepository } from "../interfaces/repositories"
import { User } from "../interfaces/types"

export class DummyAuthRepository implements AuthRepository {
    async getUser(): Promise<User | null> {
        const cookieStore = await cookies()
        const hasSession = cookieStore.get("dummy_session")

        if (!hasSession) {
            return null
        }

        // Return a mocked user
        return {
            id: "dummy-user-id",
            email: "demo@simaorka.com",
            full_name: "Demo User",
            role: "superadmin", // Changed to superadmin to allow testing admin pages
            avatar_url: "/abstract-geometric-shapes.png",
            is_active: true,
        }
    }

    async signIn(): Promise<void> {
        const cookieStore = await cookies()
        // Set a dummy session cookie
        cookieStore.set("dummy_session", "true", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 1 week
        })
    }

    async signOut(): Promise<void> {
        const cookieStore = await cookies()
        // Remove the dummy session cookie by expiring it immediately
        cookieStore.set("dummy_session", "", {
            path: "/",
            expires: new Date(0),
            maxAge: 0
        })
    }
}

"use client"

import { createContext, useContext, useEffect, useState } from "react"
import { User } from "@/backend/interfaces/types"
import { Backend } from "@/backend" // Note: This might cause issues if Backend is server-only. 
// Ideally, we should fetch via Server Actions or API routes. 
// For this rapid prototype/wireframe phase, we might mock it or assume this component runs in a way that can access storage/cookies if 'Backend' just wraps fetch calls.
// However, since Backend is defined as server-side usually, we'll strip it for now and simulate or use a server action pattern later.
// Let's assume for now we fetch user via a simple API call.

// MOCKING the fetch for "Client Side" usage since our Backend repo might be server-oriented.
// In a real Next.js app, we should use SessionProvider from next-auth or similar.
// Here, to keep it simple and working:

interface AuthContextType {
    user: User | null
    isLoading: boolean
    login: () => void // Redirects only
    logout: () => void
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    isLoading: true,
    login: () => { },
    logout: () => { },
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Simulate checking auth status
        const checkAuth = async () => {
            try {
                // In real app: const res = await fetch('/api/auth/me')
                // For now, let's just see if we can get it from a cookie or just leave it null for public testing
                // Check if we have a mock user cookie?
                // We will leave this as null by default for "Public First" testing.
                // User can "Login" via the button which sets a cookie in the server action/route.
            } catch (error) {
                console.error("Auth check failed", error)
            } finally {
                setIsLoading(false)
            }
        }
        checkAuth()
    }, [])

    const login = () => {
        // Redirect to login page
        window.location.href = "/auth/login"
    }

    const logout = () => {
        // Clear cookies logic here
        document.cookie = "auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;"
        window.location.href = "/"
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)

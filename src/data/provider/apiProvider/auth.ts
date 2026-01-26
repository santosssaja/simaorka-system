// Auth API Module
import { apiClient, tokenManager, apiCall } from "./client"
import type {
    User,
    AuthLoginRequest as LoginRequest,
    AuthRegisterRequest as RegisterRequest,
    AuthLoginResponse as LoginResponse
} from "../types"
import { API_URL } from "@/lib/config"

// Helper to reliably parse backend response
// Backend returns: { data: { access: string, refresh: string, user: ... } }
// OR sometimes flat: { access: string, ... }
function parseAuthResponse(response: any): LoginResponse {
    // 1. Unwrap "data" if present
    const data = response.data || response

    // 2. Extract tokens (handling access vs access_token)
    const accessToken = data.access || data.access_token
    const refreshToken = data.refresh || data.refresh_token

    // 3. User object
    const rawUser = data.user

    if (!accessToken) {
        throw new Error("Invalid response: Missing access token")
    }

    if (!rawUser) {
        throw new Error("Invalid response: Missing user data")
    }

    // 4. Normalize User object (Handling nested profile)
    const user: User = {
        id: rawUser.id,
        email: rawUser.email,
        is_active: rawUser.is_active,
        role: rawUser.role || (rawUser.is_staff ? "admin" : "user"),
        // Flatten profile if it exists, otherwise check top-level
        full_name: rawUser.profile?.full_name || rawUser.full_name,
        avatar_url: rawUser.profile?.profile_photo_url || rawUser.avatar_url,
    }

    return {
        access_token: accessToken,
        refresh_token: refreshToken,
        user: user
    }
}

export const authApi = {
    /**
     * Login with email and password
     */
    async login(data: LoginRequest): Promise<LoginResponse> {
        const response = await apiCall(apiClient.post<any>("/auth/login/", data))
        const authData = parseAuthResponse(response)

        tokenManager.setTokens(authData.access_token, authData.refresh_token)
        return authData
    },

    /**
     * Register new user
     */
    async register(data: RegisterRequest): Promise<LoginResponse> {
        const response = await apiCall(apiClient.post<any>("/auth/register/", data))
        const authData = parseAuthResponse(response)

        tokenManager.setTokens(authData.access_token, authData.refresh_token)
        return authData
    },

    /**
     * Login/Register with Google OAuth
     */
    async loginGoogle(token: string): Promise<LoginResponse> {
        const response = await apiCall(
            apiClient.post<any>("/auth/google/", { token })
        )
        const authData = parseAuthResponse(response)

        tokenManager.setTokens(authData.access_token, authData.refresh_token)
        return authData
    },

    /**
     * Redirect to Google OAuth (for popup/redirect flow)
     */
    redirectToGoogle(): void {
        window.location.href = `${API_URL}/auth/google/`
    },

    /**
     * Logout and clear tokens
     */
    async logout(): Promise<void> {
        try {
            await apiClient.post("/auth/logout/")
        } catch {
            // Ignore logout errors
        } finally {
            tokenManager.clearTokens()
        }
    },

    /**
     * Request password reset email
     */
    async forgotPassword(email: string): Promise<{ message: string }> {
        return apiCall(apiClient.post("/auth/forgot-password/", { email }))
    },

    /**
     * Reset password with token
     */
    async resetPassword(token: string, password: string, passwordConfirm: string): Promise<{ message: string }> {
        return apiCall(
            apiClient.post("/auth/reset-password/", {
                token,
                password,
                password_confirm: passwordConfirm,
            })
        )
    },

    /**
     * Change password (logged in user)
     */
    async changePassword(data: import("../types").AuthChangePasswordRequest): Promise<{ message: string }> {
        // Map frontend fields to likely backend fields
        const payload = {
            ...data,
            password: data.new_password,
            password_confirm: data.confirm_password || data.new_password
        }
        // Try common endpoint naming consistent with others
        return apiCall(apiClient.post("/auth/change-password/", payload))
    },

    /**
     * Refresh access token
     */
    async refresh(): Promise<{ access_token: string }> {
        const response: any = await apiCall(
            apiClient.post<any>("/auth/refresh/")
        )
        // Manual parsing for refresh which might just return access
        const data = response.data || response // Unwrap
        const accessToken = data.access || data.access_token

        if (!accessToken) throw new Error("Failed to refresh token")

        tokenManager.setAccessToken(accessToken)
        return { access_token: accessToken }
    },

    /**
     * Get current session
     */
    async getSession(): Promise<{ user: User } | null> {
        const token = tokenManager.getAccessToken()
        if (!token) return null

        try {
            const user = await apiCall(apiClient.get<User>("/me/"))
            return { user }
        } catch {
            tokenManager.clearTokens()
            return null
        }
    },
}

export default authApi

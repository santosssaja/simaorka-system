// API Client - Native fetch with interceptors
// Uses native fetch API instead of axios for zero dependencies

import { API_URL } from "@/lib/config"
const API_BASE = API_URL

import Cookies from "js-cookie"
import type { ApiError, PaginatedResponse } from "../types"

const TOKEN_KEYS = {
    ACCESS: "simaorka_access_token",
    REFRESH: "simaorka_refresh_token"
}

// Token management
export const tokenManager = {
    getAccessToken(): string | null {
        return Cookies.get(TOKEN_KEYS.ACCESS) || null
    },

    setAccessToken(token: string): void {
        if (token) {
            Cookies.set(TOKEN_KEYS.ACCESS, token, {
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict"
            })
        }
    },

    getRefreshToken(): string | null {
        return Cookies.get(TOKEN_KEYS.REFRESH) || null
    },

    setRefreshToken(token: string): void {
        Cookies.set(TOKEN_KEYS.REFRESH, token, {
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            expires: 7 // 7 days
        })
    },

    clearTokens(): void {
        Cookies.remove(TOKEN_KEYS.ACCESS)
        Cookies.remove(TOKEN_KEYS.REFRESH)
    },

    setTokens(accessToken: string, refreshToken?: string): void {
        this.setAccessToken(accessToken)
        if (refreshToken) {
            this.setRefreshToken(refreshToken)
        }
    },
}

export type { ApiError, PaginatedResponse }

// Custom API Error class to preserve details
export class ApiRequestError extends Error {
    code?: string
    details?: any

    constructor(message: string, code?: string, details?: any) {
        super(message)
        this.name = "ApiRequestError"
        this.code = code
        this.details = details
    }
}

// Helper to extract error message
export function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message
    }
    return "An unknown error occurred"
}

// Token refresh state
let isRefreshing = false
let refreshPromise: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
    if (isRefreshing && refreshPromise) {
        return refreshPromise
    }

    isRefreshing = true
    refreshPromise = (async () => {
        try {
            const response = await fetch(`${API_BASE}/auth/refresh/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
            })

            if (!response.ok) {
                tokenManager.clearTokens()
                return null
            }

            const data = await response.json()
            const payload = data.data || data
            const newToken = payload.access || payload.access_token
            tokenManager.setAccessToken(newToken)
            return newToken
        } catch {
            tokenManager.clearTokens()
            return null
        } finally {
            isRefreshing = false
            refreshPromise = null
        }
    })()

    return refreshPromise
}

// API client interface
interface RequestOptions {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE"
    body?: unknown
    headers?: Record<string, string>
}

export const apiClient = {
    async request<T>(path: string, options: RequestOptions = {}): Promise<{ data: T }> {
        const { method = "GET", body, headers: customHeaders = {} } = options

        const headers: Record<string, string> = {
            ...customHeaders,
        }

        // Add content type if body is present and not FormData
        if (body && !(body instanceof FormData)) {
            headers["Content-Type"] = "application/json"
        }

        // Add auth header
        const token = tokenManager.getAccessToken()
        if (token) {
            headers["Authorization"] = `Bearer ${token}`
        }

        const url = path.startsWith("http") ? path : `${API_BASE}${path}`

        const fetchOptions: RequestInit = {
            method,
            headers,
            credentials: "include",
        }

        if (body) {
            fetchOptions.body = body instanceof FormData ? body : JSON.stringify(body)
        }

        let response = await fetch(url, fetchOptions)

        // Handle 401 - try token refresh
        if (response.status === 401) {
            console.warn(`[ApiClient] 401 Unauthorized at ${url}. Has token? ${!!token}`)

            if (token) {
                console.log("[ApiClient] Attempting token refresh...")
                const newToken = await refreshAccessToken()
                if (newToken) {
                    console.log("[ApiClient] Refresh successful, retrying request...")
                    headers["Authorization"] = `Bearer ${newToken}`
                    response = await fetch(url, { ...fetchOptions, headers })
                } else {
                    console.error("[ApiClient] Refresh failed.")
                    // Redirect to login
                    if (typeof window !== "undefined") {
                        console.log("[ApiClient] Session expired (refresh failed), redirecting to login")
                        window.location.href = "/auth/login?reason=session_expired"
                    }
                    throw new Error("Session expired")
                }
            } else {
                // No token to begin with, just throw
                throw new Error("Unauthorized (No token)")
            }
        }

        if (!response.ok) {
            let errorMessage = `HTTP ${response.status}`
            let errorCode = "UNKNOWN"
            let errorDetails = undefined

            try {
                const errorData = await response.json()
                if (errorData?.error) {
                    errorMessage = errorData.error.message || errorMessage
                    errorCode = errorData.error.code || errorCode
                    errorDetails = errorData.error.details // Capture details
                } else if (errorData?.detail) {
                    errorMessage = errorData.detail
                } else if (errorData?.message) {
                    errorMessage = errorData.message
                }
            } catch {
                // Ignore JSON parse error
            }
            throw new ApiRequestError(errorMessage, errorCode, errorDetails)
        }

        // Handle no content response
        if (response.status === 204) {
            return { data: undefined as T }
        }

        const data = await response.json()
        return { data }
    },

    get<T>(path: string): Promise<{ data: T }> {
        return this.request<T>(path, { method: "GET" })
    },

    post<T>(path: string, body?: unknown, options?: { headers?: Record<string, string> }): Promise<{ data: T }> {
        return this.request<T>(path, { method: "POST", body, headers: options?.headers })
    },

    put<T>(path: string, body?: unknown): Promise<{ data: T }> {
        return this.request<T>(path, { method: "PUT", body })
    },

    patch<T>(path: string, body?: unknown): Promise<{ data: T }> {
        return this.request<T>(path, { method: "PATCH", body })
    },

    delete<T>(path: string): Promise<{ data: T }> {
        return this.request<T>(path, { method: "DELETE" })
    },
}

// Helper for API calls with error handling
export async function apiCall<T>(
    promise: Promise<{ data: T }>
): Promise<T> {
    try {
        const response = await promise
        return response.data
    } catch (error) {
        if (error instanceof ApiRequestError) {
            throw error
        }
        throw new Error(getErrorMessage(error))
    }
}

export default apiClient

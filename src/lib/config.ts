// Environment Configuration
export const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1"
export const BACKEND_MODE = (process.env.NEXT_PUBLIC_BACKEND_MODE || "dummy") as "dummy" | "api" | "supabase"



// Provider Index - Mode switching logic
import type { DataProvider } from "./interface"

import { BACKEND_MODE } from "@/lib/config"

let provider: DataProvider | null = null
let providerPromise: Promise<DataProvider> | null = null

async function getProvider(): Promise<DataProvider> {
    if (provider) return provider

    // Prevent multiple simultaneous imports
    if (providerPromise) return providerPromise

    providerPromise = (async () => {
        switch (BACKEND_MODE) {
            case "api":
                // Use the new modular API provider
                const { apiProvider } = await import("./apiProvider/index")
                provider = apiProvider
                break
            case "supabase":
                const { SupabaseProvider } = await import("./supabaseProvider")
                provider = new SupabaseProvider()
                break
            case "dummy":
            default:
                const { DummyProvider } = await import("./dummyProvider/index")
                provider = new DummyProvider()
                break
        }
        return provider!
    })()

    return providerPromise
}

// Helper to create nested proxy for sub-objects
function createNestedProxy(parentProp: keyof DataProvider): Record<string, Function> {
    return new Proxy({} as Record<string, Function>, {
        get(_, methodName: string) {
            return async (...args: unknown[]) => {
                const p = await getProvider()
                const subObj = p[parentProp] as Record<string, Function>
                if (subObj && typeof subObj[methodName] === "function") {
                    return subObj[methodName](...args)
                }
                throw new Error(`Method ${String(methodName)} not found on ${String(parentProp)}`)
            }
        },
    })
}

// Export a proxy that lazily loads the provider and handles nested objects
export const dataProvider: DataProvider = new Proxy({} as DataProvider, {
    get(_, prop: keyof DataProvider) {
        // Return a nested proxy for each domain
        return createNestedProxy(prop)
    },
})

// Re-export types
export * from "./types"
export type { DataProvider } from "./interface"

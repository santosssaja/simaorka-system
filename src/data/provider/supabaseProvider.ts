// Supabase Provider - Stub implementation
// Will be fully implemented when Supabase backend is ready
import type { DataProvider } from "./interface"
import { DummyProvider } from "./dummyProvider"

// For now, extend DummyProvider as a stub
// This will be replaced with actual Supabase calls later
export class SupabaseProvider extends DummyProvider implements DataProvider {
    constructor() {
        super()
        console.log("[SupabaseProvider] Using stub implementation. Will connect to Supabase when ready.")
    }

    // Override auth to use Supabase (stub for now)
    // auth = {
    //   async loginGoogle(): Promise<void> {
    //     // supabase.auth.signInWithOAuth({ provider: 'google' })
    //   },
    //   ...
    // }
}

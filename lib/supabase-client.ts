import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { AUTH_CALLBACK_PATH, AUTH_STORAGE_KEY, supabaseConfigFrom } from "./auth-session";

// One browser client per page load (decision B of Stage 4: client-only session, no
// @supabase/ssr, every page stays static). Only loaded through a dynamic import, so the
// guest-only build and the test loader never pull in the SDK.
let client: SupabaseClient | null | undefined;

export function getSupabaseClient(): SupabaseClient | null {
    if (client !== undefined) return client;
    const config = supabaseConfigFrom(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    client = config && createClient(config.url, config.publishableKey, {
        auth: {
            // PKCE: Google sends back a one-time code that only this browser can exchange.
            flowType: "pkce",
            storageKey: AUTH_STORAGE_KEY,
            persistSession: true,
            autoRefreshToken: true,
            // Only the callback page reads the code or the error from the URL; any other page
            // keeps its own query string (for example ?questionId=) untouched.
            detectSessionInUrl: (url) => url.pathname === AUTH_CALLBACK_PATH,
        },
    });
    return client;
}

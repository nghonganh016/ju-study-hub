import { GUEST, identityFromUserId, type Identity } from "./identity";
import { AUTH_STORAGE_KEY, supabaseConfigFrom, userIdFromStoredSession } from "./auth-session";

// Where the identity comes from: the Supabase session when sign-in is configured (Stage 4D),
// otherwise everyone is a guest and the app behaves exactly as it did before identities.
//
// Development only: the key below lets a developer act as a given account without signing
// in, to check that accounts and guest stay apart. It holds a user ID, wins over the real
// session, is ignored and never read in a production build, and sits outside the
// "ju-study-hub:" prefix so the Stage 1 raw capture does not see it.
export const DEV_IDENTITY_KEY = "jsh-dev-identity";

// No hint means guest. A hint that is not a user ID is an error: guessing "guest" there could
// show one person's data to another.
export function identityFromHint(raw: string | null): Identity {
    if (raw === null) return GUEST;
    const identity = identityFromUserId(raw);
    if (identity === null) throw new Error("Invalid development identity");
    return identity;
}

function signInConfigured(): boolean {
    return supabaseConfigFrom(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) !== null;
}

function identityFromSessionUserId(userId: unknown): Identity {
    const identity = identityFromUserId(userId);
    if (identity === null) throw new Error("Invalid session user");
    return identity;
}

export async function resolveIdentity(): Promise<Identity> {
    if (process.env.NODE_ENV !== "production") {
        const hint = window.localStorage.getItem(DEV_IDENTITY_KEY);
        if (hint !== null) return identityFromHint(hint);
    }
    if (!signInConfigured()) return GUEST;
    const { getSupabaseClient } = await import("./supabase-client");
    const client = getSupabaseClient();
    if (client === null) return GUEST;
    const { data, error } = await client.auth.getSession();
    if (data.session) return identityFromSessionUserId(data.session.user.id);
    if (!error) return GUEST;
    // The SDK could not load the session (for example: token expired while offline). The
    // owner of the local data is still known from the stored session; never guess the guest.
    const stored = userIdFromStoredSession(window.localStorage.getItem(AUTH_STORAGE_KEY));
    if (stored === null) return GUEST;
    return identityFromSessionUserId(stored);
}

// Calls `onChange` when the identity may have changed in another tab (sign-in, sign-out, or a
// token refresh, which the caller compares and ignores). Returns the unsubscribe.
export function subscribeIdentityChange(onChange: () => void): () => void {
    const watchHint = process.env.NODE_ENV !== "production";
    const watchSession = signInConfigured();
    if (!watchHint && !watchSession) return () => {};
    const listener = (event: StorageEvent) => {
        if (event.key === null
            || (watchHint && event.key === DEV_IDENTITY_KEY)
            || (watchSession && event.key === AUTH_STORAGE_KEY)) onChange();
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
}

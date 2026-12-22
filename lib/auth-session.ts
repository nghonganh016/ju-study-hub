// Pure helpers for sign-in (Stage 4D). No window, no storage, no SDK, so the test loader can
// run them. The Supabase client lives in lib/supabase-client.ts; the code that reads the
// browser lives in lib/identity-source.ts and components/AuthControl.tsx.

// Both values are public and compiled into the browser bundle. Without either one the app
// runs exactly as before, guest only. The literal `process.env.NEXT_PUBLIC_...` reads are
// what Next.js inlines at build time; do not read them through a variable name.
export type SupabaseConfig = { url: string; publishableKey: string };

export function supabaseConfigFrom(url: unknown, publishableKey: unknown): SupabaseConfig | null {
    if (typeof url !== "string" || typeof publishableKey !== "string") return null;
    const cleanUrl = url.trim();
    const cleanKey = publishableKey.trim();
    if (cleanUrl === "" || cleanKey === "") return null;
    try {
        const parsed = new URL(cleanUrl);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    } catch {
        return null;
    }
    return { url: cleanUrl, publishableKey: cleanKey };
}

// Where supabase-js keeps the session in this browser. It sits outside the "ju-study-hub:"
// prefix on purpose: the Stage 1 raw capture blocks the app on unknown keys under that prefix.
export const AUTH_STORAGE_KEY = "jsh-supabase-auth";

// The page that Supabase sends the browser back to after Google. It must match an entry of
// additional_redirect_urls in supabase/config.toml (and the cloud project) exactly.
export const AUTH_CALLBACK_PATH = "/auth/callback";

// A one-time message shown after a redirect (sessionStorage, so it never outlives the tab).
export const AUTH_NOTICE_KEY = "jsh-auth-notice";
export type AuthNotice = "signed-in" | "signed-out" | "not-allowed" | "cancelled" | "failed";

export const AUTH_NOTICE_TEXT: Record<AuthNotice, string> = {
    "signed-in": "Đã đăng nhập. Tiến độ của tài khoản được lưu riêng trên thiết bị này; tiến độ ở chế độ khách vẫn còn và hiện lại khi bạn đăng xuất.",
    "signed-out": "Đã đăng xuất. Bạn đang dùng chế độ khách.",
    "not-allowed": "Email này chưa được cấp quyền dùng tài khoản Ju Study Hub. Bạn vẫn dùng được chế độ khách, tiến độ lưu trên thiết bị này.",
    "cancelled": "Bạn đã hủy đăng nhập. Bạn vẫn đang dùng chế độ khách.",
    "failed": "Chưa đăng nhập được. Hãy thử lại sau; trong lúc chờ bạn vẫn dùng được chế độ khách.",
};

export function parseAuthNotice(value: unknown): AuthNotice | null {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(AUTH_NOTICE_TEXT, value) ? value as AuthNotice : null;
}

// Supabase reports a failed sign-in in the callback URL, in the query (PKCE) or the hash.
// The allowlist hook (decision D11) rejects with a 403 and its own message.
export type CallbackOutcome = { kind: "error"; notice: AuthNotice } | { kind: "none" };

export function callbackOutcome(search: string, hash: string): CallbackOutcome {
    const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
    const fragment = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
    const read = (name: string) => params.get(name) ?? fragment.get(name);
    const error = read("error");
    const code = read("error_code");
    const description = read("error_description");
    if (error === null && code === null && description === null) return { kind: "none" };
    const text = `${error ?? ""} ${code ?? ""} ${description ?? ""}`.toLowerCase();
    if (text.includes("chưa được cấp quyền") || text.includes("hook")) return { kind: "error", notice: "not-allowed" };
    if (error === "access_denied") return { kind: "error", notice: "cancelled" };
    return { kind: "error", notice: "failed" };
}

// The user ID inside the session that supabase-js stored, used only when the SDK cannot
// load the session (for example an expired token while offline). Local study data needs
// the owner, not a valid token. Anything unexpected returns undefined so the caller fails
// loudly instead of guessing the guest.
export function userIdFromStoredSession(raw: string | null): string | null | undefined {
    if (raw === null) return null;
    try {
        const parsed: unknown = JSON.parse(raw);
        if (typeof parsed !== "object" || parsed === null) return undefined;
        const user = (parsed as { user?: unknown }).user;
        if (typeof user !== "object" || user === null) return undefined;
        const id = (user as { id?: unknown }).id;
        return typeof id === "string" ? id : undefined;
    } catch {
        return undefined;
    }
}

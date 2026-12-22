"use client";

import { useEffect, useState } from "react";
import { getActiveIdentity } from "@/lib/active-identity";
import {
    AUTH_CALLBACK_PATH, AUTH_NOTICE_KEY, AUTH_NOTICE_TEXT, parseAuthNotice, supabaseConfigFrom, type AuthNotice,
} from "@/lib/auth-session";
import styles from "./AuthControl.module.css";

const configured = supabaseConfigFrom(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) !== null;

function client() {
    return import("@/lib/supabase-client").then((module) => module.getSupabaseClient());
}

// A notice is set right before a reload or a redirect and shown once on the next page.
export function setAuthNotice(notice: AuthNotice) {
    try { window.sessionStorage.setItem(AUTH_NOTICE_KEY, notice); } catch { /* the notice is a nicety */ }
}
function takeAuthNotice(): AuthNotice | null {
    try {
        const notice = parseAuthNotice(window.sessionStorage.getItem(AUTH_NOTICE_KEY));
        window.sessionStorage.removeItem(AUTH_NOTICE_KEY);
        return notice;
    } catch {
        return null;
    }
}

// Sign out of this browser only, then reload: the page cannot switch owners in place
// (see lib/active-identity.ts), and the reload shows the guest's own data again.
async function signOutAndReload(notice: AuthNotice) {
    const supabase = await client();
    setAuthNotice(notice);
    try { await supabase?.auth.signOut({ scope: "local" }); } finally { window.location.reload(); }
}

// Top-right control on every page (rendered inside StorageBootstrapGate, so the identity of
// this page load is already known). Hidden when sign-in is not configured: guest only.
export default function AuthControl() {
    const identity = getActiveIdentity();
    const [email, setEmail] = useState<string | null>(null);
    const [notice, setNotice] = useState<AuthNotice | null>(null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        // Read once after mount; sessionStorage is not available during prerendering. The
        // callback page only writes a notice for the next page, so it must not consume it.
        if (window.location.pathname === AUTH_CALLBACK_PATH) return;
        queueMicrotask(() => setNotice(takeAuthNotice()));
    }, []);

    useEffect(() => {
        if (!configured || identity.kind !== "user") return;
        let alive = true;
        client().then(async (supabase) => {
            if (!supabase || !alive) return;
            const { data } = await supabase.auth.getSession();
            if (alive) setEmail(data.session?.user.email ?? null);
            // Decision D11: an email removed from the allowlist keeps its Auth account but loses
            // its data. Sign it out so the person lands back in guest mode with an explanation.
            // Only an explicit `false` counts: a network error must not sign anyone out.
            const allowed = await supabase.rpc("studyhub_is_allowed");
            if (alive && !allowed.error && allowed.data === false) await signOutAndReload("not-allowed");
        });
        return () => { alive = false; };
    }, [identity]);

    if (!configured && notice === null) return null;

    async function signIn() {
        setBusy(true);
        const supabase = await client();
        if (!supabase) { setBusy(false); return; }
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: { redirectTo: `${window.location.origin}${AUTH_CALLBACK_PATH}` },
        });
        // On success the browser is already leaving for Google.
        if (error) { setBusy(false); setNotice("failed"); }
    }

    return <div className={styles.corner}>
        {configured && (identity.kind === "guest"
            ? <button type="button" className={styles.button} onClick={signIn} disabled={busy}>
                {busy ? "Đang mở Google..." : "Đăng nhập với Google"}
            </button>
            : <div className={styles.account}>
                <span className={styles.email} title={email ?? undefined}>{email ?? "Đã đăng nhập"}</span>
                <button type="button" className={styles.button} disabled={busy}
                    onClick={() => { setBusy(true); void signOutAndReload("signed-out"); }}>
                    Đăng xuất
                </button>
            </div>)}
        {notice && <div className={styles.notice} role="status">
            <p>{AUTH_NOTICE_TEXT[notice]}</p>
            <button type="button" className={styles.dismiss} onClick={() => setNotice(null)} aria-label="Đóng thông báo">×</button>
        </div>}
    </div>;
}

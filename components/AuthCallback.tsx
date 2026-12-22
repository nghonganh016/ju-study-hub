"use client";

import { useEffect } from "react";
import { getActiveIdentity } from "@/lib/active-identity";
import { callbackOutcome } from "@/lib/auth-session";
import { setAuthNotice } from "./AuthControl";

// By the time this renders, StorageBootstrapGate has resolved the identity, which made the
// Supabase client exchange the one-time code in the URL for a session. All that is left is to
// explain the outcome and leave the callback URL, so a reload cannot replay the code.
export default function AuthCallback() {
    useEffect(() => {
        const outcome = callbackOutcome(window.location.search, window.location.hash);
        if (outcome.kind === "error") setAuthNotice(outcome.notice);
        else if (getActiveIdentity().kind === "user") setAuthNotice("signed-in");
        window.location.replace("/");
    }, []);

    return <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center p-6" role="status">
        <p>Đang hoàn tất đăng nhập...</p>
    </main>;
}

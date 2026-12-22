import type { Metadata } from "next";
import AuthCallback from "@/components/AuthCallback";

export const metadata: Metadata = {
    title: "Đang đăng nhập | Ju Study Hub",
    robots: { index: false },
};

// Supabase sends the browser here after Google. The page stays static: the client reads the
// code or the error from the URL (see lib/supabase-client.ts).
export default function AuthCallbackPage() {
    return <AuthCallback />;
}

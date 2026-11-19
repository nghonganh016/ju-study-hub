"use client";

import { useEffect, useState, type ReactNode } from "react";
import { identityDiffersFromActive, setActiveIdentity } from "@/lib/active-identity";
import { resolveIdentity, subscribeIdentityChange } from "@/lib/identity-source";
import { captureBrowserRaw } from "@/lib/import-staging-idb";
import type { CaptureResult } from "@/lib/import-staging-capture";

type GateState =
    | { phase: "loading" }
    | { phase: "ready" }
    | { phase: "error"; result: Exclude<CaptureResult, { status: "captured" | "reused" }> }
    | { phase: "identity-error" };

function errorMessage(result: Extract<GateState, { phase: "error" }>["result"]): string {
    switch (result.status) {
        case "source-changed": return "Dữ liệu học đã thay đổi trong lúc sao lưu. Hãy thử lại để chụp bản mới.";
        case "source-incomplete":
            return result.snapshot.inventoryStatus === "unsupported-key"
                ? "Có key Ju Study Hub chưa được nhận diện. Dữ liệu vẫn nguyên vẹn; cần kiểm tra phiên bản ứng dụng trước khi tiếp tục."
                : "Không thể đọc đầy đủ dữ liệu học từ trình duyệt. Dữ liệu gốc vẫn nguyên vẹn; hãy kiểm tra quyền lưu trữ rồi thử lại.";
        case "corrupt-snapshot": return "Bản sao dữ liệu đã lưu bị hỏng. Ứng dụng không tự dùng bản khác để thay thế.";
        case "invalid-descriptor": return "Thông tin staging không nhất quán với bản sao dữ liệu. Ứng dụng chưa mở dữ liệu học.";
        case "quota-exceeded": return "Trình duyệt không còn đủ dung lượng để sao lưu dữ liệu học.";
        case "transaction-aborted": return "Giao dịch sao lưu bị hủy trước khi hoàn tất.";
        case "storage-unavailable": return "Trình duyệt hiện không cho phép truy cập vùng sao lưu dữ liệu học.";
    }
}

export default function StorageBootstrapGate({ children }: { children: ReactNode }) {
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState<GateState>({ phase: "loading" });

    // Order matters: back up the raw data first, then decide whose data this page shows, and
    // only then let any component read storage. The identity is set once per page load.
    useEffect(() => {
        let active = true;
        captureBrowserRaw().then(async (result) => {
            if (!active) return;
            if (result.status !== "captured" && result.status !== "reused") {
                setState({ phase: "error", result });
                return;
            }
            try {
                const identity = await resolveIdentity();
                if (!active) return;
                setActiveIdentity(identity);
                setState({ phase: "ready" });
            } catch {
                // Never guess: showing the wrong person's data is worse than showing none.
                if (active) setState({ phase: "identity-error" });
            }
        }, (error) => {
            if (!active) return;
            setState({ phase: "error", result: {
                status: "storage-unavailable", errorName: error instanceof Error ? error.name : "UnknownError",
            } });
        });
        return () => { active = false; };
    }, [attempt]);

    // Another tab may sign in or out. The page cannot switch in place (modules keep state in
    // memory that is not tied to an owner), so any change, or any doubt, reloads it.
    useEffect(() => {
        if (state.phase !== "ready") return;
        let alive = true;
        const unsubscribe = subscribeIdentityChange(() => {
            resolveIdentity().then(
                (next) => { if (alive && identityDiffersFromActive(next)) window.location.reload(); },
                () => { if (alive) window.location.reload(); },
            );
        });
        return () => { alive = false; unsubscribe(); };
    }, [state.phase]);

    if (state.phase === "ready") return <>{children}</>;
    if (state.phase === "loading") {
        return <main className="mx-auto flex min-h-screen max-w-xl items-center justify-center p-6" role="status">
            <p>Đang bảo vệ dữ liệu học trên thiết bị...</p>
        </main>;
    }
    return <main className="mx-auto flex min-h-screen max-w-xl flex-col items-start justify-center gap-4 p-6" role="alert">
        <h1 className="text-xl font-bold">{state.phase === "identity-error" ? "Chưa xác định được tài khoản" : "Chưa thể mở dữ liệu học"}</h1>
        <p>{state.phase === "identity-error"
            ? "Ứng dụng chưa mở dữ liệu học vì không xác định được tài khoản đang dùng trên thiết bị này, để tránh nhầm dữ liệu giữa các tài khoản. Dữ liệu đã lưu vẫn nguyên vẹn."
            : errorMessage(state.result)}</p>
        <button type="button" className="rounded-lg border px-4 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => { setState({ phase: "loading" }); setAttempt((value) => value + 1); }}>
            Thử lại
        </button>
    </main>;
}

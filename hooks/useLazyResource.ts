"use client";

import { useEffect, useState } from "react";
import type { LazyResource } from "@/lib/lazy-resource";

type State<T> = { status: "loading" } | { status: "ready"; value: T } | { status: "error" };

export default function useLazyResource<T>(resource: LazyResource<T>) {
    // A value loaded earlier (client-side navigation) shows at once. On a first page
    // load nothing is cached, so the server and the first client render match.
    const [state, setState] = useState<State<T>>(() => {
        const value = resource.peek();
        return value === undefined ? { status: "loading" } : { status: "ready", value };
    });
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        let cancelled = false;
        resource.load().then(
            (value) => { if (!cancelled) setState((previous) => previous.status === "ready" && previous.value === value
                ? previous : { status: "ready", value }); },
            () => { if (!cancelled) setState({ status: "error" }); },
        );
        return () => { cancelled = true; };
    }, [resource, attempt]);

    function retry() {
        setState({ status: "loading" });
        setAttempt((value) => value + 1);
    }

    return { state, retry };
}

// Loads a value once, on demand. Concurrent callers share one load, a success is
// kept, and a failure is forgotten so a later call can retry (for example after
// a network error while fetching a code chunk).
export type LazyResource<T> = {
    load(): Promise<T>;
    /** The loaded value, or undefined while it has not loaded successfully yet. */
    peek(): T | undefined;
};

export function createLazyResource<T>(loader: () => Promise<T>): LazyResource<T> {
    let loaded: { value: T } | null = null;
    let pending: Promise<T> | null = null;
    return {
        load() {
            if (loaded) return Promise.resolve(loaded.value);
            if (!pending) {
                pending = loader().then(
                    (value) => { loaded = { value }; pending = null; return value; },
                    (error) => { pending = null; throw error; },
                );
            }
            return pending;
        },
        peek() { return loaded?.value; },
    };
}

import { physicalKey } from "./identity";
import type { StudyStorage } from "./storage";

// Wraps a StudyStorage so every key lands in the namespace of the current identity.
// The identity is read on every call, so switching accounts needs no new adapter, and the
// key is computed before the underlying storage is touched: an invalid identity throws
// without a single read or write. Errors from the underlying storage pass through as they
// are, because callers already handle blocked and full storage.
export function scopedStorage(base: StudyStorage, resolveIdentity: () => unknown): StudyStorage {
    return {
        getItem(key) { return base.getItem(physicalKey(resolveIdentity(), key)); },
        setItem(key, value) { base.setItem(physicalKey(resolveIdentity(), key), value); },
        removeItem(key) { base.removeItem(physicalKey(resolveIdentity(), key)); },
    };
}

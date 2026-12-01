import { getActiveIdentity } from "./active-identity";
import { scopedStorage } from "./scoped-storage";

// Synchronous browser persistence. Access is lazy so importing this module during
// server rendering never reads window; callers handle blocked/quota errors.
export interface StudyStorage {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}

// The browser's storage as it is, with physical keys. Kept private on purpose: reaching it
// directly would bypass the per-identity namespace. The Stage 1 raw capture reads
// window.localStorage itself because it must see the physical keys.
const browserStorage: StudyStorage = {
    getItem(key) { return window.localStorage.getItem(key); },
    setItem(key, value) { window.localStorage.setItem(key, value); },
    removeItem(key) { window.localStorage.removeItem(key); },
};

// What the app reads and writes. Every key lands in the namespace of the identity the
// bootstrap gate resolved: guest keys are the keys the app has always used, account keys
// live under their own prefix. Before the identity is resolved, any access throws.
export const localStudyStorage: StudyStorage = scopedStorage(browserStorage, getActiveIdentity);

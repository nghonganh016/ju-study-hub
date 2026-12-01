import { isValidIdentity, sameIdentity, type Identity } from "./identity";

// The identity this page load belongs to. It is set once, by the bootstrap gate, before any
// component reads storage, and it cannot change afterwards: several modules keep state in
// memory that is not tied to an owner (bookmarks, mistakes, exam, bookmark practice), so
// switching accounts in place would mix data. A change must reload the page instead.
let active: Identity | null = null;

export function activeIdentityOrNull(): Identity | null {
    return active;
}

// Reading before it is set is a bug, not a reason to assume the guest.
export function getActiveIdentity(): Identity {
    if (active === null) throw new Error("Storage identity is not resolved yet");
    return active;
}

export function setActiveIdentity(next: unknown): void {
    if (!isValidIdentity(next)) throw new Error("Invalid storage identity");
    if (active !== null) {
        // The same identity again is fine (React Strict Mode runs effects twice).
        if (sameIdentity(active, next)) return;
        throw new Error("Storage identity changed without reloading the page");
    }
    active = Object.freeze(next.kind === "guest" ? { kind: "guest" } : { kind: "user", userId: next.userId }) as Identity;
}

// True when the page must reload to follow `next`, including when `next` is broken.
export function identityDiffersFromActive(next: unknown): boolean {
    return active === null || !sameIdentity(active, next);
}

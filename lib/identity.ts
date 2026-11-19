// Who owns the data on this device: the guest, or one signed-in account.
//
// Guest keys are the keys the app has always used and must never change. Account keys live
// under a different prefix, "ju-study-hub-account:", on purpose: the Stage 1 raw capture
// treats any unknown key that starts with "ju-study-hub:" as a problem and blocks the app.
// Everything here is pure: no window, no storage, no React.

export type Identity = { kind: "guest" } | { kind: "user"; userId: string };

export const GUEST: Identity = Object.freeze({ kind: "guest" }) as Identity;
export const ACCOUNT_KEY_PREFIX = "ju-study-hub-account:";

const USER_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const USER_ID_LENGTH = 36;

// Supabase user IDs are lower-case UUIDs. Accepting anything else would let a crafted ID
// (a colon, a path, extra text) point at another owner's keys.
export function identityFromUserId(value: unknown): Identity | null {
    if (typeof value !== "string") return null;
    const userId = value.toLowerCase();
    return USER_ID.test(userId) ? { kind: "user", userId } : null;
}

// Strict on purpose: a broken identity must fail loudly, never turn into the guest.
export function isValidIdentity(value: unknown): value is Identity {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record);
    if (record.kind === "guest") return keys.length === 1;
    return record.kind === "user" && keys.length === 2 && typeof record.userId === "string" && USER_ID.test(record.userId);
}

// Equal only when both are valid and name the same owner; a broken value is never "the same".
export function sameIdentity(a: unknown, b: unknown): boolean {
    if (!isValidIdentity(a) || !isValidIdentity(b)) return false;
    return a.kind === "guest" ? b.kind === "guest" : b.kind === "user" && a.userId === b.userId;
}

export function parseAccountKey(key: string): { userId: string; logicalKey: string } | null {
    if (!key.startsWith(ACCOUNT_KEY_PREFIX)) return null;
    const rest = key.slice(ACCOUNT_KEY_PREFIX.length);
    const userId = rest.slice(0, USER_ID_LENGTH);
    if (!USER_ID.test(userId) || rest[USER_ID_LENGTH] !== ":") return null;
    return { userId, logicalKey: rest.slice(USER_ID_LENGTH + 1) };
}

// The key actually written to storage. Guest keys pass through untouched.
export function physicalKey(identity: unknown, logicalKey: unknown): string {
    if (!isValidIdentity(identity)) throw new Error("Invalid storage identity");
    if (typeof logicalKey !== "string") throw new Error("Storage key must be a string");
    if (logicalKey.startsWith(ACCOUNT_KEY_PREFIX)) throw new Error("Storage key uses the reserved account prefix");
    return identity.kind === "guest" ? logicalKey : `${ACCOUNT_KEY_PREFIX}${identity.userId}:${logicalKey}`;
}

// The logical key behind a key seen in a storage event, or null when it belongs to someone else.
export function logicalKeyOf(identity: unknown, key: string): string | null {
    if (!isValidIdentity(identity)) return null;
    const account = parseAccountKey(key);
    if (identity.kind === "guest") return account || key.startsWith(ACCOUNT_KEY_PREFIX) ? null : key;
    return account && account.userId === identity.userId ? account.logicalKey : null;
}

// For "storage" listeners. A null key means the whole storage was cleared, so refresh.
export function matchesStorageEvent(identity: unknown, eventKey: string | null, logicalKey: string): boolean {
    if (!isValidIdentity(identity)) return false;
    return eventKey === null || logicalKeyOf(identity, eventKey) === logicalKey;
}

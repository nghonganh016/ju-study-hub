import { GUEST, identityFromUserId, type Identity } from "./identity";

// Where the identity comes from. There is no sign-in yet (Stage 4D), so everyone is a guest,
// and the app behaves exactly as it did before identities existed.
//
// Development only: the key below lets a developer act as a given account without any SDK, to
// check that accounts and guest stay apart. It holds a user ID, is ignored and never read in a
// production build, and sits outside the "ju-study-hub:" prefix so the Stage 1 raw capture does
// not see it. Stage 4D replaces this source with the real session.
export const DEV_IDENTITY_KEY = "jsh-dev-identity";

// No hint means guest. A hint that is not a user ID is an error: guessing "guest" there could
// show one person's data to another.
export function identityFromHint(raw: string | null): Identity {
    if (raw === null) return GUEST;
    const identity = identityFromUserId(raw);
    if (identity === null) throw new Error("Invalid development identity");
    return identity;
}

export async function resolveIdentity(): Promise<Identity> {
    if (process.env.NODE_ENV === "production") return GUEST;
    return identityFromHint(window.localStorage.getItem(DEV_IDENTITY_KEY));
}

// Calls `onChange` when the identity may have changed in another tab. Returns the unsubscribe.
export function subscribeIdentityChange(onChange: () => void): () => void {
    if (process.env.NODE_ENV === "production") return () => {};
    const listener = (event: StorageEvent) => {
        if (event.key === DEV_IDENTITY_KEY || event.key === null) onChange();
    };
    window.addEventListener("storage", listener);
    return () => window.removeEventListener("storage", listener);
}

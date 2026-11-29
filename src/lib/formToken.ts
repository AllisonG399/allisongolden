import { createHmac, timingSafeEqual } from "crypto";

// Signed timing token for the contact form.
// Format: "<issuedAtMs>.<hex HMAC-SHA256 of issuedAtMs>"
// Stateless: the server only needs FORM_TOKEN_SECRET to verify it.

export const TOKEN_MIN_AGE_MS = 3_000; // Faster than this is not a human
export const TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1000; // 2 hours

function sign(payload: string, secret: string): string {
    return createHmac("sha256", secret).update(payload).digest("hex");
}

export function createFormToken(secret: string): string {
    const issuedAt = Date.now().toString();
    return `${issuedAt}.${sign(issuedAt, secret)}`;
}

export type TokenResult = "valid" | "invalid" | "too_fast" | "expired";

export function verifyFormToken(token: unknown, secret: string): TokenResult {
    if (typeof token !== "string" || token.length > 200) {
        return "invalid";
    }

    const [issuedAt, signature, ...rest] = token.split(".");

    if (rest.length > 0 || !/^\d{13}$/.test(issuedAt ?? "") || !/^[0-9a-f]{64}$/.test(signature ?? "")) {
        return "invalid";
    }

    const expected = Buffer.from(sign(issuedAt, secret), "hex");
    const received = Buffer.from(signature, "hex");

    if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
        return "invalid";
    }

    const age = Date.now() - Number(issuedAt);

    if (age < TOKEN_MIN_AGE_MS) {
        return "too_fast";
    }

    if (age > TOKEN_MAX_AGE_MS) {
        return "expired";
    }

    return "valid";
}

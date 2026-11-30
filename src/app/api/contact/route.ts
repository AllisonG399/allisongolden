import { NextResponse } from "next/server";
import emailjs from "@emailjs/nodejs";
import { verifyFormToken } from "@/lib/formToken";

// Required server-only environment variables
const REQUIRED_ENV = [
    "EMAILJS_SERVICE_ID",
    "EMAILJS_TEMPLATE_ID",
    "EMAILJS_PUBLIC_KEY",
    "EMAILJS_PRIVATE_KEY",
    "FORM_TOKEN_SECRET",
] as const;

// Per-IP rate limiter (backup to the Vercel Firewall rule)
// Note: in-memory state is per server instance and resets on cold starts.
const rateLimit = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX_ENTRIES = 5_000;

// Global send cap across ALL visitors (best-effort, per server instance)
const GLOBAL_CAPS = [
    { windowMs: 60 * 60 * 1000, max: 5 }, // 5 per hour
    { windowMs: 24 * 60 * 60 * 1000, max: 10 }, // 10 per day
];
const globalWindows = GLOBAL_CAPS.map(() => ({ start: 0, count: 0 }));

function globalCapReached(now: number): boolean {
    return GLOBAL_CAPS.some((cap, i) => {
        const w = globalWindows[i];

        if (now - w.start >= cap.windowMs) {
            w.start = now;
            w.count = 0;
        }

        return w.count >= cap.max;
    });
}

function recordGlobalSend() {
    globalWindows.forEach((w) => w.count++);
}

function pruneRateLimit(now: number) {
    for (const [ip, time] of rateLimit) {
        if (now - time >= RATE_LIMIT_WINDOW) {
            rateLimit.delete(ip);
        }
    }

    // Hard ceiling so the map can never grow without bound
    if (rateLimit.size > RATE_LIMIT_MAX_ENTRIES) {
        rateLimit.clear();
    }
}

// Remove control characters (including line breaks) from single-line fields
function cleanSingleLine(value: string): string {
    return value.replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, " ").trim();
}

// Remove control characters from the message but keep tabs and line breaks
function cleanMultiLine(value: string): string {
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

export async function POST(request: Request) {

    try {

        // Verify server configuration (log names only, never values)
        const missingEnv = REQUIRED_ENV.filter((key) => !process.env[key]);

        if (missingEnv.length > 0) {
            console.error("Contact API error: missing env vars:", missingEnv.join(", "));
            return NextResponse.json(
                { message: "Failed to send message." },
                { status: 500 }
            );
        }

        // Safely parse the request body
        let body;

        try {
            body = await request.json();
        } catch {
            return NextResponse.json(
                { message: "Invalid request body." },
                { status: 400 }
            );
        }

        const {
            name,
            email,
            subject,
            message,
            honeypot,
            formToken,
        } = body ?? {};

        // Verify incoming data types
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof subject !== "string" ||
            typeof message !== "string" ||
            typeof honeypot !== "string"
        ) {
            return NextResponse.json(
                { message: "Invalid request data." },
                { status: 400 }
            );
        }

        // Honeypot check: pretend success so bots don't learn they were caught
        if (honeypot.trim() !== "") {
            return NextResponse.json(
                { message: "Message sent successfully." },
                { status: 200 }
            );
        }

        // Clean input
        const cleanName = cleanSingleLine(name);
        const cleanEmail = cleanSingleLine(email);
        const cleanSubject = cleanSingleLine(subject);
        const cleanMessage = cleanMultiLine(message);

        // Required fields
        if (
            cleanName.length === 0 ||
            cleanEmail.length === 0 ||
            cleanMessage.length === 0
        ) {
            return NextResponse.json(
                { message: "Name, email, and message are required." },
                { status: 400 }
            );
        }

        // Length limits
        if (
            cleanName.length > 100 ||
            cleanEmail.length > 255 ||
            cleanSubject.length > 150 ||
            cleanMessage.length > 1000
        ) {
            return NextResponse.json(
                { message: "One or more fields are too long." },
                { status: 400 }
            );
        }

        // Email validation (single @, no characters used for header tricks)
        const emailRegex = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return NextResponse.json(
                { message: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        // Signed timing token
        const tokenResult = verifyFormToken(formToken, process.env.FORM_TOKEN_SECRET!);

        if (tokenResult !== "valid") {
            return NextResponse.json(
                {
                    code: "TOKEN_RETRY",
                    message: "This form has expired. Please try again.",
                },
                { status: 400 }
            );
        }

        // Identify the requester
        const forwardedFor = request.headers.get("x-forwarded-for");
        const ip = forwardedFor?.split(",")[0].trim() || "unknown";

        const now = Date.now();
        pruneRateLimit(now);

        const lastRequest = rateLimit.get(ip);

        // Rate limit requests from the same IP
        if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) {
            return NextResponse.json(
                { message: "Please wait a minute before sending another message." },
                { status: 429 }
            );
        }

        // Global cap across all visitors
        if (globalCapReached(now)) {
            return NextResponse.json(
                {
                    code: "CAP_REACHED",
                    message: "I'm receiving a lot of messages right now. Please email me directly.",
                },
                { status: 503 }
            );
        }

        // Record the request before sending
        rateLimit.set(ip, now);
        recordGlobalSend();

        // Send email through EmailJS
        await emailjs.send(
            process.env.EMAILJS_SERVICE_ID!,
            process.env.EMAILJS_TEMPLATE_ID!,
            {
                from_name: cleanName,
                from_email: cleanEmail,
                subject: cleanSubject,
                message: cleanMessage,
            },
            {
                publicKey: process.env.EMAILJS_PUBLIC_KEY!,
                privateKey: process.env.EMAILJS_PRIVATE_KEY!,
            }
        );

        return NextResponse.json(
            { message: "Message sent successfully." },
            { status: 200 }
        );

    } catch (error) {
        console.error("Contact API error:", error);

        return NextResponse.json(
            { message: "Failed to send message." },
            { status: 500 }
        );
    }
}

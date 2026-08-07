import { NextResponse } from "next/server";
import emailjs from "@emailjs/nodejs";

// Server-side rate limiter
const rateLimit = new Map<string, number>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute

export async function POST(request: Request) {


    try {
        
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
        } = body;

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

        // Honeypot check
        if (honeypot.trim() !== "") {
            return NextResponse.json(
                { message: "Invalid request." },
                { status: 400 }
            );
        }

        // Clean input
        const cleanName = name.trim();
        const cleanEmail = email.trim();
        const cleanSubject = subject.trim();
        const cleanMessage = message.trim();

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

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(cleanEmail)) {
            return NextResponse.json(
                { message: "Please provide a valid email address." },
                { status: 400 }
            );
        }

        // Identify the requester 
        const forwardedFor = request.headers.get("x-forwarded-for"); 
        const ip = forwardedFor?.split(",")[0].trim() || "unknown"; 
        
        const now = Date.now(); 
        const lastRequest = rateLimit.get(ip); 
        
        // Rate limit requests from the same IP 
        if (lastRequest && now - lastRequest < RATE_LIMIT_WINDOW) { 
            return NextResponse.json( 
                { message: "Please wait a few seconds before trying again." }, 
                { status: 429 } 
            ); 
        }
        
        // Record the request before sending 
        rateLimit.set(ip, now);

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
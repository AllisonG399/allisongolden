import { NextResponse } from "next/server";
import { createFormToken } from "@/lib/formToken";

// Never cache: every visitor needs a fresh timestamp
export const dynamic = "force-dynamic";

export async function GET() {
    const secret = process.env.FORM_TOKEN_SECRET;

    if (!secret) {
        console.error("Contact token error: missing env var FORM_TOKEN_SECRET");
        return NextResponse.json(
            { message: "Contact form is unavailable." },
            { status: 500 }
        );
    }

    return NextResponse.json(
        { token: createFormToken(secret) },
        { status: 200, headers: { "Cache-Control": "no-store" } }
    );
}

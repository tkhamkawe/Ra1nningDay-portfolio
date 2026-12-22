import { Resend } from "resend";
import { NextResponse } from "next/server";
import { contactRecipient } from "@/content/site";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readText(value, maxLength) {
    return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request) {
    if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
        return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });
    }

    let payload;
    try {
        payload = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    if (!payload || typeof payload !== "object") {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    if (readText(payload.website, 200)) {
        return NextResponse.json({ ok: true });
    }

    const name = readText(payload.name, 100);
    const email = readText(payload.email, 254);
    const company = readText(payload.company, 120);
    const subject = readText(payload.subject, 160);
    const message = readText(payload.message, 5000);

    if (name.length < 2 || !emailPattern.test(email) || subject.length < 3 || message.length < 10) {
        return NextResponse.json({ error: "Please complete every required field with valid information." }, { status: 400 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [contactRecipient],
        replyTo: email,
        subject: `[Portfolio contact] ${subject}`,
        text: [
            "New portfolio contact message",
            "",
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${company || "Not provided"}`,
            "",
            "Message:",
            message,
        ].join("\n"),
    });

    if (error) {
        return NextResponse.json({ error: "Unable to send your message. Please try again later." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
}

"use client";

import { useState } from "react";

const inputClass = "w-full border-2 border-foreground bg-background p-3 font-mono text-foreground placeholder:text-muted-foreground";

export default function ContactForm() {
    const [status, setStatus] = useState({ type: "", message: "" });
    const [isSending, setIsSending] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        setIsSending(true);
        setStatus({ type: "", message: "" });

        const formData = new FormData(event.currentTarget);
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(formData)),
        });
        const result = await response.json();

        if (!response.ok) {
            setStatus({ type: "error", message: result.error || "Unable to send your message." });
            setIsSending(false);
            return;
        }

        event.currentTarget.reset();
        setStatus({ type: "success", message: "Thanks — your message has been sent." });
        setIsSending(false);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000] md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 font-mono font-bold">Full name<input className={inputClass} name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
                <label className="space-y-2 font-mono font-bold">Email address<input className={inputClass} name="email" type="email" required maxLength={254} autoComplete="email" /></label>
            </div>
            <label className="block space-y-2 font-mono font-bold">Company or organization <span className="font-normal text-muted-foreground">(optional)</span><input className={inputClass} name="company" maxLength={120} autoComplete="organization" /></label>
            <label className="block space-y-2 font-mono font-bold">Subject<input className={inputClass} name="subject" required minLength={3} maxLength={160} /></label>
            <label className="block space-y-2 font-mono font-bold">Message<textarea className={inputClass} name="message" required minLength={10} maxLength={5000} rows={8} /></label>
            <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="flex flex-wrap items-center justify-between gap-4 border-t-2 border-foreground pt-6">
                <p role="status" aria-live="polite" className={status.type === "error" ? "font-mono text-sm text-red-700" : "font-mono text-sm text-muted-foreground"}>{status.message || "Your email address is used only to reply to this message."}</p>
                <button type="submit" disabled={isSending} className="border-2 border-foreground bg-primary px-5 py-3 font-mono font-bold text-primary-foreground hover:bg-background hover:text-foreground disabled:opacity-50">{isSending ? "Sending…" : "Send message"}</button>
            </div>
        </form>
    );
}

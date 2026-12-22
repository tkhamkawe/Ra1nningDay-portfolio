"use client";

import { useState } from "react";

const labelClass = "block text-sm font-semibold";
const inputClass = "mt-2 block w-full rounded border border-muted bg-transparent px-3.5 py-3 text-base font-normal text-foreground";
const sendFailed = "Unable to send your message. Please try again later.";

export default function ContactForm() {
    const [status, setStatus] = useState({ type: "", message: "" });
    const [isSending, setIsSending] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        // React clears event.currentTarget once the handler awaits, so keep the form.
        const form = event.currentTarget;
        setIsSending(true);
        setStatus({ type: "", message: "" });

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            const result = await response.json();

            if (response.ok) {
                form.reset();
                setStatus({ type: "success", message: "Thanks, your message has been sent." });
            } else {
                setStatus({ type: "error", message: result.error || sendFailed });
            }
        } catch {
            setStatus({ type: "error", message: sendFailed });
        } finally {
            setIsSending(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-[40rem] space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
                <label className={labelClass}>Full name<input className={inputClass} name="name" required minLength={2} maxLength={100} autoComplete="name" /></label>
                <label className={labelClass}>Email address<input className={inputClass} name="email" type="email" required maxLength={254} autoComplete="email" /></label>
            </div>
            <label className={labelClass}>Company or organization <span className="font-normal text-muted">(optional)</span><input className={inputClass} name="company" maxLength={120} autoComplete="organization" /></label>
            <label className={labelClass}>Subject<input className={inputClass} name="subject" required minLength={3} maxLength={160} /></label>
            <label className={labelClass}>Message<textarea className={inputClass} name="message" required minLength={10} maxLength={5000} rows={7} /></label>
            <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                <button type="submit" disabled={isSending} className="cursor-pointer rounded bg-foreground px-5 py-3 font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-default disabled:opacity-50">
                    {isSending ? "Sending…" : "Send message"}
                </button>
                <p role="status" aria-live="polite" className={status.type ? "text-sm font-semibold" : "text-sm text-muted"}>
                    {status.message || "Your email address is used only to reply to this message."}
                </p>
            </div>
        </form>
    );
}

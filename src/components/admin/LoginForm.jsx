"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm({ configured }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [message, setMessage] = useState(searchParams.get("error") === "not-authorized" ? "This account is not an administrator." : "");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function onSubmit(event) {
        event.preventDefault();
        setIsSubmitting(true);
        setMessage("");
        const formData = new FormData(event.currentTarget);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithPassword({ email: formData.get("email"), password: formData.get("password") });

        if (error) {
            setMessage(error.message);
            setIsSubmitting(false);
            return;
        }

        const destination = searchParams.get("next");
        router.replace(destination?.startsWith("/") && !destination.startsWith("//") ? destination : "/admin");
        router.refresh();
    }

    if (!configured) return <p className="border-2 border-amber-700 bg-amber-50 p-4 font-mono text-amber-950">Add the Supabase values from <code>.env.example</code> before signing in.</p>;

    return (
        <form onSubmit={onSubmit} className="space-y-5 border-4 border-foreground bg-card p-6 text-card-foreground shadow-[8px_8px_0_0_#000]">
            <label className="block space-y-2 font-mono font-bold">Email<input name="email" type="email" required className="w-full border-2 border-foreground bg-background p-3 text-foreground" /></label>
            <label className="block space-y-2 font-mono font-bold">Password<input name="password" type="password" required className="w-full border-2 border-foreground bg-background p-3 text-foreground" /></label>
            {message && <p role="alert" className="font-mono text-sm text-red-700">{message}</p>}
            <button type="submit" disabled={isSubmitting} className="w-full border-2 border-foreground bg-primary px-4 py-3 font-mono text-primary-foreground hover:bg-background hover:text-foreground disabled:opacity-50">{isSubmitting ? "Signing in…" : "Sign in"}</button>
        </form>
    );
}

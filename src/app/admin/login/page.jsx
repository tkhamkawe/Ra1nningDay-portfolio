import LoginForm from "@/components/admin/LoginForm";
import { isSupabaseConfigured } from "@/lib/supabase/server";
import { Suspense } from "react";

export const metadata = { title: "Admin login | Ra1nningDay Portfolio" };

export default function AdminLoginPage() {
    return (
        <main className="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
            <div className="w-full space-y-6"><p className="font-mono text-sm uppercase tracking-[0.2em]">Portfolio CMS</p><h1 className="font-mono text-4xl font-bold">Admin login</h1><Suspense fallback={<div className="h-56 border-4 border-black" />}><LoginForm configured={isSupabaseConfigured} /></Suspense></div>
        </main>
    );
}

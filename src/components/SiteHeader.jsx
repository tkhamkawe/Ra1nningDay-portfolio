import Link from "next/link";
import { ModeToggle } from "@/components/ModeToggle";
import { profile } from "@/content/site";

export default function SiteHeader() {
    return (
        <header className="flex min-h-11 items-center justify-between pt-5 sm:pt-8">
            <Link href="/" aria-label={`${profile.wordmark}, home`} className="py-2 text-lg font-extrabold tracking-[0.02em] hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]">
                {profile.wordmark}
            </Link>
            <ModeToggle />
        </header>
    );
}

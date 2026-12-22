import Link from "next/link";
import { ModeToggle } from "@/components/ModeToggle";
import { profile } from "@/content/site";

export default function SiteHeader({ showName = true }) {
    return (
        <header className="flex min-h-11 items-center justify-end pt-5 sm:pt-8">
            {showName && (
                <Link href="/" className="mr-auto py-2.5 font-semibold hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]">
                    {profile.name}
                </Link>
            )}
            <ModeToggle />
        </header>
    );
}

import Link from "next/link";
import { ModeToggle } from "@/components/ModeToggle";
import SectionNav from "@/components/SectionNav";
import { profile } from "@/content/site";

// A sticky bar on top; from 1280px (xl) it moves into the free margin left of the content column.
// `current` marks a menu item on subpages, or null for none. Home leaves it out and follows scrolling.
export default function SiteHeader({ current }) {
    return (
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-background xl:fixed xl:left-[calc(50%-38rem)] xl:top-8 xl:w-36 xl:flex-col xl:items-start xl:gap-5 xl:border-0">
            <Link href="/" aria-label={`${profile.wordmark}, home`} className="flex min-h-11 items-center text-lg font-extrabold tracking-[0.02em] hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px] max-[359px]:hidden">
                {profile.wordmark}
            </Link>
            <SectionNav current={current} />
            <ModeToggle />
        </header>
    );
}

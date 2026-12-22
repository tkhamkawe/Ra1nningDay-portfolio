import Link from "next/link";
import { profile } from "@/content/site";

const linkClass = "py-1.5 transition-colors hover:text-foreground";

export default function Footer() {
    return (
        <footer className="mt-auto pt-20 sm:pt-28">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-line py-7 text-sm text-muted">
                <p>© {new Date().getFullYear()} {profile.name}</p>
                <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
                    <Link href="/project" className={linkClass}>Projects</Link>
                    <Link href="/portfolio" className={linkClass}>PDF portfolio</Link>
                    <Link href="/contact" className={linkClass}>Contact</Link>
                </nav>
            </div>
        </footer>
    );
}

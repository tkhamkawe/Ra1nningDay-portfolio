import { ArrowUpRight } from "lucide-react";
import { socials } from "@/content/site";

export default function SocialLinks() {
    return (
        <ul className="flex flex-wrap gap-x-7">
            {socials.map((social) => (
                <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-2 font-semibold hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]">
                        {social.label}
                        <ArrowUpRight aria-hidden="true" className="size-4 text-accent" />
                    </a>
                </li>
            ))}
        </ul>
    );
}

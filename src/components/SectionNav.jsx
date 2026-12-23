"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
];

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

// Where the browser stops when it jumps to a section.
function landingPosition(element) {
    const margin = parseFloat(getComputedStyle(element).scrollMarginTop);
    const top = element.getBoundingClientRect().top + window.scrollY - margin;
    return Math.max(0, Math.min(top, maxScroll()));
}

// The section under a reading line near the top of the window. Over the last screenful the line
// slides to the bottom, so the closing sections get their turn although they cannot reach the top.
function sectionBeingRead() {
    const view = window.innerHeight;
    const max = maxScroll();
    const ramp = Math.min(view, max);
    const progress = ramp > 0 ? Math.max(0, 1 - (max - window.scrollY) / ramp) : 0;
    const start = view * 0.25;
    const line = start + (view - start) * progress ** 2;

    return sections.findLast(({ id }) => document.getElementById(id).getBoundingClientRect().top <= line)?.id ?? sections[0].id;
}

/** `current` is fixed on subpages; leave it out on home to follow the scroll position. */
export default function SectionNav({ current }) {
    const isHome = current === undefined;
    const [active, setActive] = useState(isHome ? sections[0].id : current);
    const chosen = useRef(null);

    // A chosen section stays marked on the way there and after landing, until the reader scrolls away.
    function choose(id) {
        const element = document.getElementById(id);
        if (!element) return;
        const position = landingPosition(element);
        chosen.current = { id, position, distance: Math.abs(window.scrollY - position) };
        setActive(id);
    }

    useEffect(() => {
        if (!isHome) return;

        function follow() {
            const target = chosen.current;
            if (target) {
                const distance = Math.abs(window.scrollY - target.position);
                if (distance <= target.distance + 1) {
                    target.distance = distance;
                    return;
                }
                chosen.current = null;
            }
            setActive(sectionBeingRead());
        }

        function followHash() {
            if (sections.some(({ id }) => `#${id}` === window.location.hash)) choose(window.location.hash.slice(1));
        }

        function remeasure() {
            chosen.current = null;
            follow();
        }

        follow();
        followHash();
        window.addEventListener("scroll", follow, { passive: true });
        window.addEventListener("hashchange", followHash);
        window.addEventListener("resize", remeasure);
        return () => {
            window.removeEventListener("scroll", follow);
            window.removeEventListener("hashchange", followHash);
            window.removeEventListener("resize", remeasure);
        };
    }, [isHome]);

    // On home a plain anchor lets the browser move keyboard focus to the section as well.
    const Anchor = isHome ? "a" : Link;

    return (
        <nav aria-label="Sections" className="flex xl:w-full xl:flex-col">
            {sections.map(({ id, label }) => (
                <Anchor
                    key={id}
                    href={`/#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    onClick={isHome ? () => choose(id) : undefined}
                    className="relative flex min-h-13 items-center px-1.5 text-[0.8125rem] text-muted transition-colors before:absolute before:inset-x-1.5 before:bottom-0 before:h-0.5 hover:text-foreground aria-[current]:text-foreground aria-[current]:before:bg-accent max-[359px]:text-xs sm:px-3 sm:text-[0.9375rem] sm:before:inset-x-3 xl:min-h-11 xl:gap-3 xl:px-0 xl:before:static xl:before:w-3.5 xl:before:bg-line xl:before:transition-[width,background-color] xl:aria-[current]:before:w-7 xl:aria-[current]:before:bg-accent motion-reduce:before:transition-none"
                >
                    {label}
                </Anchor>
            ))}
        </nav>
    );
}

"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

// Both icons are rendered and CSS picks one, so nothing shifts before hydration.
export function ModeToggle() {
    const { resolvedTheme, setTheme } = useTheme();

    return (
        <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Switch between dark and light mode"
            className="-mr-3 grid xl:-ml-3 xl:mr-0 size-11 cursor-pointer place-items-center text-muted transition-colors hover:text-foreground"
        >
            <Sun aria-hidden="true" className="hidden size-5 dark:block" />
            <Moon aria-hidden="true" className="size-5 dark:hidden" />
        </button>
    );
}

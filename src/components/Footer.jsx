import { portfolioLastUpdated } from "@/lib/site-data";

export default function Footer() {
    return (
        <footer className="border-4 border-foreground bg-card px-4 py-5 text-card-foreground">
            <div className="container mx-auto flex flex-col gap-2 font-mono text-sm md:flex-row md:items-center md:justify-between">
                <p>© {new Date().getFullYear()} Ra1nningDay</p>
                <p className="text-muted-foreground">Last updated: {portfolioLastUpdated}</p>
            </div>
        </footer>
    );
}

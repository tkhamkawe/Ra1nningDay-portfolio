import Link from "next/link";
import { awards, experience } from "@/lib/profile-data";

function Heading({ children }) {
    return <h2 className="mb-8 inline-block border-b-4 border-foreground pb-2 font-mono text-3xl font-bold uppercase md:text-4xl">{children}</h2>;
}

export default function HomeHighlights() {
    return (
        <section className="relative z-10 space-y-16 pb-24" aria-label="Career highlights">
            <div>
                <Heading>Professional Experience</Heading>
                <div className="grid gap-6 md:grid-cols-2">
                    {experience.slice(0, 2).map((item) => <article key={item.company} className="border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000]"><span className="mb-4 inline-block bg-primary px-3 py-1 font-mono text-sm font-bold text-primary-foreground">{item.period}</span><h3 className="font-mono text-xl font-bold">{item.company}</h3><p className="mt-1 font-mono font-semibold text-muted-foreground">{item.role}</p></article>)}
                </div>
            </div>
            <div>
                <Heading>Awards & Achievements</Heading>
                <div className="grid gap-6 md:grid-cols-3">
                    {awards.map((award) => <article key={award.title} className="border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000]"><h3 className="font-mono text-lg font-bold">{award.title}</h3><p className="mt-3 font-mono text-sm text-muted-foreground">{award.project}</p></article>)}
                </div>
            </div>
            <div className="flex justify-center"><Link href="/bio" className="border-2 border-foreground bg-primary px-5 py-3 font-mono font-bold text-primary-foreground hover:bg-background hover:text-foreground">View full profile →</Link></div>
        </section>
    );
}

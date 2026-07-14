import { awards, experience } from "@/lib/profile-data";

function SectionHeading({ children, id }) {
    return <h2 id={id} className="mb-10 inline-block border-b-4 border-foreground pb-2 font-mono text-3xl font-bold uppercase md:text-4xl">{children}</h2>;
}

export default function ProfessionalExperience() {
    return (
        <div className="mt-24 space-y-24 pb-24">
            <section aria-labelledby="experience-heading">
                <SectionHeading id="experience-heading">Professional Experience</SectionHeading>
                <ol className="space-y-6 border-l-4 border-foreground pl-5 md:pl-8">
                    {experience.map((item) => <li key={`${item.company}-${item.period}`} className="relative"><span className="absolute -left-[2.05rem] top-7 h-4 w-4 border-2 border-foreground bg-background md:-left-[2.8rem]" /><article className="border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000] md:p-7"><div className="mb-5 flex flex-col gap-2 border-b-2 border-foreground pb-4 md:flex-row md:items-start md:justify-between"><div><h3 className="font-mono text-xl font-bold md:text-2xl">{item.company}</h3><p className="font-mono font-semibold text-muted-foreground">{item.role}</p></div><span className="w-fit bg-primary px-3 py-1 font-mono text-sm font-bold text-primary-foreground">{item.period}</span></div><p className="font-mono leading-relaxed">{item.summary}</p></article></li>)}
                </ol>
            </section>
            <section aria-labelledby="awards-heading">
                <SectionHeading id="awards-heading">Awards & Achievements</SectionHeading>
                <div className="grid gap-6 md:grid-cols-3">
                    {awards.map((award) => <article key={award.title} className="border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000] md:p-6"><p className="mb-4 border-b-2 border-foreground pb-4 font-mono text-lg font-bold">{award.title}</p><p className="mb-4 font-mono text-sm font-semibold text-muted-foreground">{award.project}</p><p className="font-mono text-sm leading-relaxed">{award.detail}</p></article>)}
                </div>
            </section>
        </div>
    );
}

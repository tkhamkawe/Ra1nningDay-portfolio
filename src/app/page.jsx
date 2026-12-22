import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import ProjectList from "@/components/ProjectList";
import SiteHeader from "@/components/SiteHeader";
import SocialLinks from "@/components/SocialLinks";
import { awards, education, experience, profile, projects } from "@/content/site";

const sections = [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
];

const rowClass = "border-t border-line py-5 sm:grid sm:grid-cols-[11rem_1fr]";
const moreClass = "inline-flex items-center gap-1.5 py-2 font-semibold hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]";

function Section({ id, title, children }) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-8 pt-16 sm:pt-20">
            <h2 id={`${id}-heading`} className="mb-4 text-3xl font-bold tracking-tight">{title}</h2>
            {children}
        </section>
    );
}

export default function Home() {
    return (
        <>
            <SiteHeader showName={false} />
            <main>
                <div className="grid items-end gap-9 pt-4 sm:grid-cols-[1fr_15rem] sm:gap-10 md:grid-cols-[1fr_18rem]">
                    <div>
                        <h1 className="text-[2.75rem] font-bold leading-none tracking-[-0.035em] sm:text-6xl md:text-7xl">
                            {profile.name.split(" ").map((part) => (
                                <span key={part} className="block">{part} </span>
                            ))}
                        </h1>
                        <p className="mt-6 max-w-[24em] text-xl leading-snug sm:text-2xl sm:leading-snug">
                            Software engineer connecting{" "}
                            <span className="whitespace-nowrap underline decoration-accent decoration-2 underline-offset-[5px]">systems, data and AI</span>
                        </p>
                        <p className="mt-4 flex flex-wrap items-center gap-x-2.5 text-sm text-muted">
                            {profile.location}
                            <span aria-hidden="true" className="size-[7px] rounded-full bg-accent" />
                            {profile.study}
                        </p>
                        <nav aria-label="Sections" className="mt-6 flex flex-wrap gap-x-6 text-muted sm:-mb-2">
                            {sections.map((section) => (
                                <a key={section.id} href={`#${section.id}`} className="py-2 transition-colors hover:text-foreground">
                                    {section.label}
                                </a>
                            ))}
                        </nav>
                    </div>
                    <div className="relative h-[19rem] overflow-hidden rounded sm:h-[22rem] md:h-[25rem]">
                        <Image
                            src="/hero.jpg"
                            alt="Plam at a desk, looking at a screen"
                            fill
                            priority
                            sizes="(max-width: 640px) 100vw, 288px"
                            className="object-cover object-[40%_48%]"
                        />
                    </div>
                </div>

                <Section id="about" title="About">
                    <p className="mb-9 max-w-[38em] text-lg leading-relaxed">{profile.about}</p>
                    <dl>
                        <div className={rowClass}>
                            <dt className="mb-2 text-sm text-muted sm:pt-0.5">Education</dt>
                            <dd className="space-y-4">
                                {education.map((item) => (
                                    <div key={item.title}>
                                        <p className="font-bold">{item.title}</p>
                                        <p className="mt-1 max-w-[60ch] leading-relaxed text-muted">{item.detail}</p>
                                    </div>
                                ))}
                            </dd>
                        </div>
                        <div className={rowClass}>
                            <dt className="mb-2 text-sm text-muted sm:pt-0.5">Awards</dt>
                            <dd className="space-y-4">
                                {awards.map((award) => (
                                    <div key={award.title}>
                                        <p className="font-bold">{award.title}</p>
                                        <p className="mt-1">
                                            {award.href ? <Link href={award.href} className="text-link">{award.subtitle}</Link> : award.subtitle}
                                        </p>
                                        <p className="mt-1 max-w-[60ch] leading-relaxed text-muted">{award.detail}</p>
                                    </div>
                                ))}
                            </dd>
                        </div>
                    </dl>
                </Section>

                <Section id="experience" title="Experience">
                    <ol>
                        {experience.map((job) => (
                            <li key={job.company} className={rowClass}>
                                <p className="mb-1.5 flex flex-wrap gap-x-3 text-sm text-muted sm:flex-col sm:pt-0.5">
                                    <span>{job.period}</span>
                                    {job.type && <span className="text-[0.8125rem]">{job.type}</span>}
                                </p>
                                <div>
                                    <h3 className="text-lg font-bold leading-snug">
                                        {job.role} <span className="font-normal">at {job.company}</span>
                                    </h3>
                                    <p className="mt-1 max-w-[60ch] leading-relaxed text-muted">{job.summary}</p>
                                    {job.skills.length > 0 && <p className="mt-1.5 text-sm">{job.skills.join("\u00a0· ")}</p>}
                                </div>
                            </li>
                        ))}
                    </ol>
                </Section>

                <Section id="projects" title="Projects">
                    <ProjectList projects={projects.filter((project) => project.featured)} />
                    <Link href="/project" className={`${moreClass} mt-1`}>
                        View all projects <ArrowRight aria-hidden="true" className="size-4 text-accent" />
                    </Link>
                </Section>

                <Section id="contact" title="Contact">
                    <p className="mb-4 max-w-[38em] text-lg leading-relaxed">
                        Tell me about your project, role or collaboration idea.
                    </p>
                    <div className="flex flex-wrap gap-x-7">
                        <Link href="/contact" className={moreClass}>
                            Send a message <ArrowRight aria-hidden="true" className="size-4 text-accent" />
                        </Link>
                        <SocialLinks />
                    </div>
                </Section>
            </main>
        </>
    );
}

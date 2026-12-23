import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ProjectList from "@/components/ProjectList";
import SiteHeader from "@/components/SiteHeader";
import SocialLinks from "@/components/SocialLinks";
import { awards, education, experience, pages, profile, projects } from "@/content/site";
import { homeJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pages.home, path: "/" });

const rowClass = "border-t border-line py-5 sm:grid sm:grid-cols-[11rem_1fr]";
const moreClass = "inline-flex items-center gap-1.5 py-2 font-semibold hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]";

function Section({ id, title, children }) {
    return (
        <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-4 pt-16 sm:scroll-mt-0 sm:pt-20 xl:-scroll-mt-8">
            <h2 id={`${id}-heading`} className="mb-4 text-3xl font-bold tracking-tight">{title}</h2>
            {children}
        </section>
    );
}

export default function Home() {
    return (
        <>
            <JsonLd data={homeJsonLd} />
            <SiteHeader />
            <main>
                <div className="grid items-end gap-9 pt-8 sm:grid-cols-[1fr_15rem] sm:gap-10 md:grid-cols-[1fr_18rem] xl:pt-4">
                    <div>
                        <h1 className="text-[clamp(2rem,10.4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.035em] md:text-[3.75rem]">
                            {profile.nameLines.map((line) => (
                                <span key={line} className="block">{line} </span>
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
                    </div>
                    <div className="relative h-[19rem] overflow-hidden rounded sm:h-[22rem] md:h-[25rem]">
                        <Image
                            src="/hero.jpg"
                            alt="Palm at a desk, looking at a screen"
                            fill
                            priority
                            sizes="(max-width: 640px) 100vw, 288px"
                            className="object-cover object-[40%_48%]"
                        />
                    </div>
                </div>

                <Section id="about" title="About">
                    <div className="max-w-[38em] space-y-4 text-lg leading-relaxed">
                        {profile.about.map((paragraph) => (
                            <p key={paragraph}>{paragraph}</p>
                        ))}
                    </div>
                    <Link href="/about" className={`${moreClass} mb-7 mt-3`}>
                        More about me <ArrowRight aria-hidden="true" className="size-4 text-accent" />
                    </Link>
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

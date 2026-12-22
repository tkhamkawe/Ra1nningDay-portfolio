import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

const linkClass = "inline-flex items-center gap-1 hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]";

function ProjectTitle({ project }) {
    if (project.href) {
        return (
            <a href={project.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {project.title}
                <ArrowUpRight aria-hidden="true" className="size-[1.1em] text-accent" />
            </a>
        );
    }

    if (project.detail) {
        return (
            <Link href={`/project/${project.slug}`} className={linkClass}>
                {project.title}
                <ArrowRight aria-hidden="true" className="size-[1.1em] text-accent" />
            </Link>
        );
    }

    return project.title;
}

export default function ProjectList({ projects, headingLevel: Heading = "h3" }) {
    return (
        <ul>
            {projects.map((project) => (
                <li key={project.slug} className="grid grid-cols-[3.25rem_1fr] border-t border-line py-5 sm:grid-cols-[11rem_1fr]">
                    <span className="pt-0.5 text-sm text-muted">{project.year}</span>
                    <div>
                        <Heading className="text-lg font-bold leading-snug">
                            <ProjectTitle project={project} />
                        </Heading>
                        <p className="mt-1 max-w-[60ch] leading-relaxed text-muted">{project.summary}</p>
                        <p className="mt-1.5 text-sm">{project.tags.join("\u00a0· ")}</p>
                    </div>
                </li>
            ))}
        </ul>
    );
}

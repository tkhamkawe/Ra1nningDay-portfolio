import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import { profile, projects } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

const projectsWithPage = projects.filter((project) => project.detail);

export function generateStaticParams() {
    return projectsWithPage.map((project) => ({ id: project.slug }));
}

async function findProject(params) {
    const { id } = await params;
    return projectsWithPage.find((project) => project.slug === id);
}

export async function generateMetadata({ params }) {
    const project = await findProject(params);
    if (!project) return {};
    return pageMetadata({
        title: `${project.title} | ${profile.fullName}`,
        description: project.summary,
        path: `/project/${project.slug}`,
    });
}

export default async function ProjectPage({ params }) {
    const project = await findProject(params);

    // Projects dropped from the site had their own URLs, so send those visitors to the list.
    if (!project) redirect("/project");

    return (
        <>
            <SiteHeader current="projects" />
            <main>
                <PageTitle>{project.title}</PageTitle>
                <p className="max-w-[38em] text-lg leading-relaxed">{project.detail.description}</p>
                <p className="mt-4 text-sm">{[project.year, ...project.tags].join(" · ")}</p>
                <div className="mt-12 space-y-10">
                    {project.detail.images.map((image) => (
                        <figure key={image.src}>
                            <Image
                                src={image.src}
                                width={image.width}
                                height={image.height}
                                alt={image.caption}
                                sizes="(max-width: 928px) 100vw, 864px"
                                className="h-auto max-h-[44rem] w-auto max-w-full rounded border border-line"
                            />
                            <figcaption className="mt-2.5 text-sm text-muted">{image.caption}</figcaption>
                        </figure>
                    ))}
                </div>
                <Link href="/project" className="mt-10 inline-flex items-center gap-1.5 py-2 font-semibold hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-[5px]">
                    <ArrowLeft aria-hidden="true" className="size-4 text-accent" /> All projects
                </Link>
            </main>
        </>
    );
}

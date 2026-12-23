import PageTitle from "@/components/PageTitle";
import ProjectList from "@/components/ProjectList";
import SiteHeader from "@/components/SiteHeader";
import { pages, projects } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pages.projects, path: "/project" });

export default function ProjectsPage() {
    return (
        <>
            <SiteHeader current="projects" />
            <main>
                <PageTitle>Projects</PageTitle>
                <ProjectList projects={projects} headingLevel="h2" />
            </main>
        </>
    );
}

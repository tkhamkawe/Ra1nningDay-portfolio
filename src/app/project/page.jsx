import PageTitle from "@/components/PageTitle";
import ProjectList from "@/components/ProjectList";
import SiteHeader from "@/components/SiteHeader";
import { projects } from "@/content/site";

export const metadata = { title: "Projects" };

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

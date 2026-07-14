import ProjectGrid from "@/components/ProjectGrid";
import { getPublishedProjects } from "@/lib/projects";

export default async function ProjectsPage() {
    const projects = await getPublishedProjects();
    return <div className="mt-15"><ProjectGrid projects={projects} /></div>;
}

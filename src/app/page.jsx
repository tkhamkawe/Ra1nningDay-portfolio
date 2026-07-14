import HomeContent from "@/components/HomeContent";
import { getPublishedProjects } from "@/lib/projects";

export default async function Home() {
    const projects = await getPublishedProjects();
    return <HomeContent projects={projects} />;
}

import { notFound } from "next/navigation";
import ProjectForm from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/admin";
import { getProjectForAdmin } from "@/lib/projects";

export const metadata = { title: "Edit project | Ra1nningDay Portfolio" };

export default async function EditProjectPage({ params }) {
    await requireAdmin();
    const { id } = await params;
    const project = await getProjectForAdmin(id);
    if (!project) notFound();
    return <main className="min-h-[70vh] px-4 py-16"><div className="mx-auto mb-8 max-w-4xl"><p className="font-mono text-sm uppercase tracking-[0.2em]">Portfolio CMS</p><h1 className="font-mono text-4xl font-bold">Edit project</h1></div><ProjectForm project={project} /></main>;
}

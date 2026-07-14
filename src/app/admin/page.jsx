import Link from "next/link";
import DeleteProjectButton from "@/components/admin/DeleteProjectButton";
import { requireAdmin } from "@/lib/admin";
import { getAllProjectsForAdmin } from "@/lib/projects";

export const metadata = { title: "Manage projects | Ra1nningDay Portfolio" };

export default async function AdminPage() {
    await requireAdmin();
    const projects = await getAllProjectsForAdmin();

    return (
        <main className="mx-auto min-h-[70vh] max-w-6xl px-4 py-16">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 mt-10"><div><p className="font-mono text-sm uppercase tracking-[0.2em]">Portfolio CMS</p><h1 className="font-mono text-4xl font-bold">Projects</h1></div><Link href="/admin/projects/new" className="border-2 border-foreground bg-primary px-4 py-3 font-mono text-primary-foreground hover:bg-background hover:text-foreground">+ Add project</Link></div>
            {projects.length === 0 ? <div className="border-4 border-dashed border-foreground p-8 font-mono">No projects yet. Add your first one.</div> : <div className="overflow-x-auto border-4 border-foreground bg-card text-card-foreground shadow-[8px_8px_0_0_#000]"><table className="w-full min-w-[640px] border-collapse text-left font-mono"><thead className="border-b-4 border-foreground bg-primary text-primary-foreground"><tr><th className="p-4">Project</th><th className="p-4">URL</th><th className="p-4">Status</th><th className="p-4">Order</th><th className="p-4" aria-label="Actions" /></tr></thead><tbody>{projects.map((project) => <tr key={project.id} className="border-b-2 border-foreground last:border-0"><td className="p-4 font-bold">{project.title}</td><td className="p-4 text-sm">/{project.slug}</td><td className="p-4">{project.is_published ? "Published" : "Draft"}</td><td className="p-4">{project.sort_order}</td><td className="flex gap-2 p-4"><Link href={`/admin/projects/${project.id}`} className="border-2 border-foreground px-3 py-2 text-sm hover:bg-primary hover:text-primary-foreground">Edit</Link><DeleteProjectButton id={project.id} title={project.title} /></td></tr>)}</tbody></table></div>}
        </main>
    );
}

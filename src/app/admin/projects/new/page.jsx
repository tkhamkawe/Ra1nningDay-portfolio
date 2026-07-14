import ProjectForm from "@/components/admin/ProjectForm";
import { requireAdmin } from "@/lib/admin";

export const metadata = { title: "Add project | Ra1nningDay Portfolio" };

export default async function NewProjectPage() {
    await requireAdmin();
    return <main className="min-h-[70vh] px-4 py-16 mt-10"><div className="mx-auto mb-8 max-w-4xl"><p className="font-mono text-sm uppercase tracking-[0.2em]">Portfolio CMS</p><h1 className="font-mono text-4xl font-bold">Add project</h1></div><ProjectForm /></main>;
}

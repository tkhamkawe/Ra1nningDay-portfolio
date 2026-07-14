"use client";

import Link from "next/link";
import CloudinaryImageField from "./CloudinaryImageField";
import { createProject, updateProject } from "@/app/admin/projects/actions";

const inputClass = "w-full border-2 border-foreground bg-background p-3 font-mono text-foreground";

export default function ProjectForm({ project }) {
    const action = project ? updateProject.bind(null, project.id) : createProject;
    const gallery = project?.project_images?.map((image) => image.image_url).join("\n") || "";

    return (
        <form action={action} className="mx-auto max-w-4xl space-y-8 border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000] md:p-8">
            <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 font-mono font-bold">Title<input name="title" required defaultValue={project?.title} className={inputClass} /></label>
                <label className="space-y-2 font-mono font-bold">URL slug<input name="slug" required defaultValue={project?.slug} placeholder="carebridge" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" className={inputClass} /><span className="block text-xs font-normal text-muted-foreground">Lowercase English, numbers, and hyphens only.</span></label>
            </div>
            <label className="block space-y-2 font-mono font-bold">Short description<textarea name="short_description" required defaultValue={project?.short_description} rows={3} className={inputClass} /></label>
            <label className="block space-y-2 font-mono font-bold">Full description<textarea name="description" required defaultValue={project?.description} rows={7} className={inputClass} /></label>
            <div className="grid gap-6 md:grid-cols-2">
                <label className="space-y-2 font-mono font-bold">Technologies<input name="technologies" defaultValue={project?.technologies?.join(", ")} placeholder="Next.js, Supabase, Cloudinary" className={inputClass} /><span className="block text-xs font-normal text-muted-foreground">Separate each technology with a comma.</span></label>
                <label className="space-y-2 font-mono font-bold">Display order<input name="sort_order" type="number" defaultValue={project?.sort_order || 0} className={inputClass} /></label>
            </div>
            <CloudinaryImageField name="cover_image_url" label="Cover image" defaultValue={project?.cover_image_url || ""} helpText="The first URL is used as the project card image." />
            <CloudinaryImageField name="project_images" label="Project gallery" defaultValue={gallery} helpText="Upload or paste every image you want to show on the detail page." />
            <label className="block space-y-2 font-mono font-bold">Reference links<textarea name="reference_urls" defaultValue={project?.reference_urls?.join("\n")} rows={3} placeholder="https://github.com/..." className={inputClass} /><span className="block text-xs font-normal text-muted-foreground">One URL per line.</span></label>
            <label className="flex items-center gap-3 font-mono font-bold"><input type="checkbox" name="is_published" defaultChecked={project?.is_published ?? true} className="h-5 w-5 accent-black" />Publish this project on the portfolio</label>
            <div className="flex flex-wrap justify-end gap-3 border-t-2 border-foreground pt-6"><Link href="/admin" className="border-2 border-foreground px-4 py-2 font-mono hover:bg-primary hover:text-primary-foreground">Cancel</Link><button type="submit" className="border-2 border-foreground bg-primary px-4 py-2 font-mono text-primary-foreground hover:bg-background hover:text-foreground">{project ? "Save changes" : "Create project"}</button></div>
        </form>
    );
}

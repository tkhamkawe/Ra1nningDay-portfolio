"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin";

function lines(value) {
    return value.split("\n").map((item) => item.trim()).filter(Boolean);
}

function projectValues(formData) {
    const slug = formData.get("slug")?.trim().toLowerCase();
    if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error("Slug must use lowercase English letters, numbers, and hyphens only.");
    }

    return {
        slug,
        title: formData.get("title")?.trim(),
        short_description: formData.get("short_description")?.trim() || "",
        description: formData.get("description")?.trim() || "",
        cover_image_url: lines(formData.get("cover_image_url") || "")[0] || null,
        technologies: (formData.get("technologies") || "").split(",").map((item) => item.trim()).filter(Boolean),
        reference_urls: lines(formData.get("reference_urls") || ""),
        is_published: formData.get("is_published") === "on",
        sort_order: Number(formData.get("sort_order") || 0),
    };
}

async function replaceImages(supabase, projectId, formData) {
    const images = lines(formData.get("project_images") || "");
    const { error: deleteError } = await supabase.from("project_images").delete().eq("project_id", projectId);
    if (deleteError) throw new Error("Could not replace project images.");
    if (!images.length) return;

    const { error } = await supabase.from("project_images").insert(
        images.map((image_url, sort_order) => ({ project_id: projectId, image_url, sort_order }))
    );
    if (error) throw new Error("Could not save project images.");
}

function refreshProjects() {
    revalidatePath("/");
    revalidatePath("/project");
}

export async function createProject(formData) {
    const { supabase } = await requireAdmin();
    const { data: project, error } = await supabase.from("projects").insert(projectValues(formData)).select("id").single();
    if (error) throw new Error("Could not create project. The slug may already be in use.");
    await replaceImages(supabase, project.id, formData);
    refreshProjects();
    redirect("/admin");
}

export async function updateProject(id, formData) {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("projects").update(projectValues(formData)).eq("id", id);
    if (error) throw new Error("Could not update project. The slug may already be in use.");
    await replaceImages(supabase, id, formData);
    refreshProjects();
    redirect("/admin");
}

export async function deleteProject(id) {
    const { supabase } = await requireAdmin();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) throw new Error("Could not delete project.");
    refreshProjects();
    redirect("/admin");
}

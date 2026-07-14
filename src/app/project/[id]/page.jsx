import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedProject } from "@/lib/projects";

function isImageUrl(url) {
    return /\.(avif|gif|jpe?g|png|webp)(\?.*)?$/i.test(url);
}

export default async function ProjectPage({ params }) {
    const { id: slug } = await params;
    const project = await getPublishedProject(slug);

    if (!project) notFound();

    return (
        <div className="min-h-screen pt-[80px]">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr_1fr] gap-8 relative">
                    <aside className="lg:sticky lg:top-[80px] lg:max-h-[calc(100vh-100px)] overflow-y-auto">
                        <div className="space-y-6 lg:space-y-8 p-4 lg:p-6">
                            <h1 className="text-4xl font-serif font-bold border-b-4 border-foreground pb-2">{project.title}</h1>
                            <section className="space-y-4"><h2 className="text-2xl font-mono font-semibold">Description</h2><p className="text-lg font-mono">{project.description}</p></section>
                            {project.reference_urls?.length > 0 && <section className="space-y-4"><h2 className="text-2xl font-mono font-semibold">References</h2>{project.reference_urls.map((reference) => isImageUrl(reference) ? <Link href={reference} key={reference} target="_blank" className="block"><Image src={reference} width={800} height={400} className="mt-6 w-full border-4 border-foreground object-cover" alt={`${project.title} reference`} /></Link> : <Link href={reference} key={reference} target="_blank" className="block break-all font-mono underline underline-offset-4 hover:text-muted-foreground">{reference}</Link>)}</section>}
                        </div>
                    </aside>
                    <section className="border-0 lg:border-x border-foreground min-h-screen p-4 lg:p-6">
                        <div className="space-y-4 lg:space-y-6">
                            {project.project_images?.map((image) => <figure key={image.image_url}><Image src={image.image_url} width={800} height={400} className="w-full object-cover border-4 border-foreground" alt={image.caption || project.title} />{image.caption && <figcaption className="mt-2 font-mono text-sm">{image.caption}</figcaption>}</figure>)}
                        </div>
                    </section>
                    <aside className="lg:sticky lg:top-[80px] lg:max-h-[calc(100vh-100px)] overflow-y-auto"><div className="space-y-4 p-4 lg:p-6"><h2 className="text-2xl font-serif font-semibold border-b-4 border-foreground pb-2">Technologies</h2><div className="flex flex-wrap gap-2">{project.technologies?.map((tech) => <span key={tech} className="px-3 py-1 border border-foreground rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-card hover:text-card-foreground transition-colors duration-300">{tech}</span>)}</div></div></aside>
                </div>
            </div>
        </div>
    );
}

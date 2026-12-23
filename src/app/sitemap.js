import { projects, siteUrl } from "@/content/site";

export default function sitemap() {
    const projectPaths = projects.filter((project) => project.detail).map((project) => `/project/${project.slug}`);
    return ["", "/about", "/project", ...projectPaths, "/portfolio", "/contact"].map((path) => ({ url: siteUrl + path }));
}

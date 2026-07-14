import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

const legacyProjects = [
    {
        id: "legacy-carebridge",
        slug: "carebridge",
        title: "CareBridge",
        cover_image_url: "/projects/carebridge.png",
        short_description:
            "A platform connecting elderly individuals with caregivers through GPS-based search, health assessments, and a caregiving knowledge forum.",
        description:
            "Care Bridge is a platform designed to connect elderly individuals with suitable caregivers. It features a self-health assessment tool and stores health data from village health volunteers, making it easier to track health status and review historical records.",
        technologies: ["PHP", "Laravel", "MySQL"],
        reference_urls: [
            "/projects/ref/3.jpg",
            "/projects/ref/1.jpg",
            "/projects/ref/2.jpg",
        ],
        project_images: [
            { image_url: "/projects/carebridge.png", sort_order: 0 },
            { image_url: "/projects/about.png", sort_order: 1 },
            { image_url: "/projects/caregiver.png", sort_order: 2 },
            { image_url: "/projects/notify.png", sort_order: 3 },
            { image_url: "/projects/chat.png", sort_order: 4 },
            { image_url: "/projects/profile.png", sort_order: 5 },
            { image_url: "/projects/edit-profile.png", sort_order: 6 },
        ],
    },
    {
        id: "legacy-cpvc-news",
        slug: "cpvc-news",
        title: "CPVC News",
        cover_image_url: "/projects/cpvc-blog/1.png",
        short_description:
            "A central hub for campus news, events, student achievements, and announcements.",
        description:
            "The website provides campus news, event updates, student achievements, and important announcements in one place.",
        technologies: ["PHP", "FastRoute", "MySQL"],
        reference_urls: [],
        project_images: [],
    },
    {
        id: "legacy-group-portfolio",
        slug: "group-portfolio",
        title: "Group Portfolio Website",
        cover_image_url: "/projects/group-port/6.png",
        short_description:
            "A unified portfolio for a team to present its work, skills, and achievements.",
        description:
            "A digital platform designed to showcase a group's collaborative work, member profiles, skills, and achievements.",
        technologies: ["React", "TypeScript", "Bootstrap"],
        reference_urls: [],
        project_images: [],
    },
    {
        id: "legacy-gooderhealth",
        slug: "gooderhealth",
        title: "GooderHealth",
        cover_image_url: "/project4.jpg",
        short_description: "A breathtaking view of the mountains.",
        description: "A breathtaking view of the mountains.",
        technologies: [],
        reference_urls: [],
        project_images: [],
    },
    {
        id: "legacy-educational-media",
        slug: "educational-media-development",
        title: "Educational Media Development Website",
        cover_image_url: "/projects/cpvc-media/1.png",
        short_description:
            "An educational media project supporting engaging online learning resources.",
        description:
            "The team developed an educational media project to improve engagement, retention, and the learning experience for students and teachers.",
        technologies: [],
        reference_urls: [],
        project_images: [],
    },
    {
        id: "legacy-cyber-security",
        slug: "cyber-security",
        title: "Cyber Security",
        cover_image_url: "/project6.jpg",
        short_description: "A deep dive into the world of cyber security.",
        description: "A deep dive into the world of cyber security.",
        technologies: [],
        reference_urls: [],
        project_images: [],
    },
];

export async function getPublishedProjects() {
    if (!isSupabaseConfigured) return legacyProjects;

    const supabase = await createClient();
    const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(image_url, caption, sort_order)")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

    if (error) throw new Error("Could not load projects.");
    return data;
}

export async function getPublishedProject(slug) {
    if (!isSupabaseConfigured) {
        return legacyProjects.find((project) => project.slug === slug) ?? null;
    }

    const supabase = await createClient();
    const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(image_url, caption, sort_order)")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

    if (error?.code === "PGRST116") return null;
    if (error) throw new Error("Could not load this project.");
    return data;
}

export async function getAllProjectsForAdmin() {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(image_url, caption, sort_order)")
        .order("sort_order", { ascending: true });

    if (error) throw new Error("Could not load projects.");
    return data;
}

export async function getProjectForAdmin(id) {
    const supabase = await createClient();
    const { data, error } = await supabase
        .from("projects")
        .select("*, project_images(image_url, caption, sort_order)")
        .eq("id", id)
        .single();

    if (error?.code === "PGRST116") return null;
    if (error) throw new Error("Could not load this project.");
    return data;
}

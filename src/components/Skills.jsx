const skillGroups = [
    {
        title: "Backend & APIs",
        skills: ["TypeScript", "NestJS", "Go", "Gin", "Python", "FastAPI", "RESTful APIs"],
    },
    {
        title: "Frontend",
        skills: ["React", "Next.js", "Tailwind CSS", "Zustand", "Bootstrap"],
    },
    {
        title: "Databases & ORM",
        skills: ["PostgreSQL", "MySQL", "Prisma", "Drizzle ORM", "SQLAlchemy", "Neon"],
    },
    {
        title: "Cloud & DevOps",
        skills: ["Docker", "GitHub Actions", "Linux", "Vercel", "Render", "Fly.io", "Google Container Registry"],
    },
    {
        title: "AI & Automation",
        skills: ["LangChain", "LangGraph", "OpenAI Agents SDK", "n8n", "Google ADK"],
    },
];

const tools = [
    "Better Auth",
    "JWT",
    "OAuth",
    "Git",
    "GitHub",
    "Postman",
    "Jest",
    "Pytest",
    "k6",
    "Prometheus",
    "Sentry",
    "Grafana",
    "Umami",
    "Arch Linux",
    "Ubuntu",
    "XAMPP",
    "Netlify",
    "Neovim",
    "Bash/Zsh",
    "FileZilla",
];

function SkillGroup({ title, skills }) {
    return (
        <section className="border-2 border-foreground bg-card p-4 text-card-foreground">
            <h3 className="mb-4 border-b-2 border-foreground pb-2 font-mono text-lg font-bold uppercase tracking-wider">
                {title}
            </h3>
            <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                    <li key={skill} className="bg-primary px-2 py-1 font-mono text-xs font-semibold text-primary-foreground">
                        {skill}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Skills() {
    return (
        <section className="relative z-10 h-full border-4 border-foreground bg-card p-5 text-card-foreground shadow-[8px_8px_0_0_#000] md:p-6">
            <h2 className="mb-6 border-b-4 border-foreground pb-2 font-mono text-2xl font-bold uppercase tracking-wider">
                Technical Skills
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
                {skillGroups.map((group) => <SkillGroup key={group.title} {...group} />)}
            </div>
            <section className="mt-4 border-2 border-dashed border-foreground p-4" aria-labelledby="tools-heading">
                <h3 id="tools-heading" className="mb-3 font-mono text-sm font-bold uppercase tracking-wider">Tools & Platforms</h3>
                <p className="font-mono text-sm leading-relaxed text-muted-foreground">{tools.join(" · ")}</p>
            </section>
        </section>
    );
}

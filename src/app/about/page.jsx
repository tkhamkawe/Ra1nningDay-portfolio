import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import { aboutPage } from "@/content/site";

export const metadata = { title: aboutPage.title, description: aboutPage.description };

export default function AboutPage() {
    return (
        <>
            <SiteHeader current="about" />
            <main>
                <PageTitle>{aboutPage.title}</PageTitle>
                {aboutPage.sections.map((section) => (
                    <section key={section.heading} className="mt-12 first:mt-0">
                        <h2 className="mb-4 text-2xl font-bold tracking-tight">{section.heading}</h2>
                        <div className="max-w-[38em] space-y-4 text-lg leading-relaxed">
                            {section.paragraphs.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                ))}
            </main>
        </>
    );
}

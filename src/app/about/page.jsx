import { Noto_Sans_Thai } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import { aboutPage, pages, profile } from "@/content/site";
import { aboutJsonLd, pageMetadata } from "@/lib/seo";

// Manrope has no Thai letters. Only this page shows Thai, so only this page loads the font.
const notoSansThai = Noto_Sans_Thai({
    variable: "--font-noto-sans-thai",
    subsets: ["thai"],
});

export const metadata = pageMetadata({ ...pages.about, path: "/about" });

export default function AboutPage() {
    return (
        <>
            <JsonLd data={aboutJsonLd} />
            <SiteHeader current="about" />
            <main>
                <PageTitle>{aboutPage.title}</PageTitle>
                <p lang="th" className={`${notoSansThai.variable} -mt-3 font-thai text-xl text-muted`}>
                    {profile.thaiName} ({profile.thaiNickname})
                </p>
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

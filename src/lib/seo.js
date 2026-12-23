import { pages, profile, siteUrl, socials } from "@/content/site";

export const shareImage = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: `${profile.fullName}, ${profile.jobTitle}, ${profile.location}`,
};

// Next.js replaces `openGraph` as a whole on each page instead of merging it, so every page sets all of it.
// The Twitter title, description and image are filled in from it.
export function pageMetadata({ title, description, path }) {
    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            title,
            description,
            url: path,
            siteName: profile.fullName,
            locale: "en_US",
            type: "website",
            images: [shareImage],
        },
        twitter: { card: "summary_large_image" },
    };
}

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

const person = {
    "@type": "Person",
    "@id": personId,
    name: profile.fullName,
    alternateName: [profile.thaiName, profile.nickname, profile.thaiNickname],
    description: pages.home.description,
    url: siteUrl,
    image: `${siteUrl}/hero.jpg`,
    jobTitle: profile.jobTitle,
    sameAs: socials.map((social) => social.href),
};

export const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "WebSite",
            "@id": websiteId,
            name: profile.fullName,
            url: siteUrl,
            description: pages.home.description,
            inLanguage: "en",
            publisher: { "@id": personId },
        },
        person,
    ],
};

export const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/about`,
    url: `${siteUrl}/about`,
    name: pages.about.title,
    description: pages.about.description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    mainEntity: person,
};

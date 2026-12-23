import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pages.portfolio, path: "/portfolio" });

const pdf = "/plam-portfolio.pdf";

export default function PortfolioPage() {
    return (
        <>
            <SiteHeader current={null} />
            <main>
                <PageTitle>PDF portfolio</PageTitle>
                <p className="flex flex-wrap items-baseline gap-x-7 gap-y-1 text-lg">
                    <a href={pdf} target="_blank" rel="noopener noreferrer" className="text-link py-1 font-semibold">Open in a new tab</a>
                    <a href={pdf} download className="text-link py-1 font-semibold">Download</a>
                    <span className="text-sm text-muted">22 pages, 35 MB</span>
                </p>
                {/* Phone browsers show only the first page of an embedded PDF, so they get the links alone. */}
                <iframe
                    src={pdf}
                    title="PDF portfolio"
                    loading="lazy"
                    className="mt-8 hidden aspect-[4/5] w-full rounded border border-line md:block"
                />
            </main>
        </>
    );
}

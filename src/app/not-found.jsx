import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import { profile } from "@/content/site";

export const metadata = {
    title: `Page not found | ${profile.fullName}`,
    description: "There is nothing at this address.",
};

export default function NotFound() {
    return (
        <>
            <SiteHeader current={null} />
            <main>
                <PageTitle>Page not found</PageTitle>
                <p className="text-lg">
                    There is nothing at this address. <Link href="/" className="text-link font-semibold">Go to the home page</Link>
                </p>
            </main>
        </>
    );
}

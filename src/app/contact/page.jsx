import ContactForm from "@/components/ContactForm";
import PageTitle from "@/components/PageTitle";
import SiteHeader from "@/components/SiteHeader";
import SocialLinks from "@/components/SocialLinks";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...pages.contact, path: "/contact" });

export default function ContactPage() {
    return (
        <>
            <SiteHeader current="contact" />
            <main>
                <PageTitle>Contact</PageTitle>
                <p className="max-w-[38em] text-lg leading-relaxed">
                    Tell me about your project, role or collaboration idea. I will reply to the email address you provide.
                </p>
                <div className="mb-8 mt-3">
                    <SocialLinks />
                </div>
                <ContactForm />
            </main>
        </>
    );
}

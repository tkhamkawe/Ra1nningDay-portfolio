import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | Ra1nningDay Portfolio" };

export default function ContactPage() {
    return (
        <main className="mx-auto min-h-[70vh] max-w-4xl px-4 pb-16 pt-[120px] md:pt-[145px]">
            <div className="mb-10 max-w-2xl"><p className="mb-3 font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground">Get in touch</p><h1 className="mb-4 border-b-4 border-foreground pb-2 font-mono text-4xl font-bold uppercase">Contact</h1><p className="font-mono leading-relaxed">Tell me about your project, role, or collaboration idea. I will reply to the email address you provide.</p></div>
            <ContactForm />
        </main>
    );
}

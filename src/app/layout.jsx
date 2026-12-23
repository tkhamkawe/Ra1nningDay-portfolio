import { Manrope } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/content/site";

const manrope = Manrope({
    variable: "--font-manrope",
    subsets: ["latin"],
});

export const metadata = {
    title: {
        default: `${profile.name} | ${profile.wordmark}`,
        template: `%s | ${profile.wordmark}`,
    },
    description: profile.description,
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-scroll-behavior="smooth" className={manrope.variable} suppressHydrationWarning>
            <body className="bg-background font-sans text-foreground antialiased">
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className="mx-auto flex min-h-dvh max-w-[58rem] flex-col px-5 sm:px-8 xl:pt-19">
                        {children}
                        <Footer />
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}

"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function Portfolio() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    return (
        <div className="relative min-h-screen">
            <motion.div
                ref={ref}
                className="container mx-auto pt-[130px] md:pt-[150px] px-4 pb-16"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
            >
                {/* Header */}
                <motion.div
                    className="flex flex-col items-center mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <h1 className="font-mono uppercase inline-block pb-2 border-b-4 text-3xl md:text-4xl font-bold text-center">
                        Portfolio
                    </h1>
                    <p className="text-muted-foreground mt-4 text-center max-w-lg">
                        ดู Portfolio ฉบับเต็มได้ที่นี่ หรือ{" "}
                        <a
                            href="/plam-portfolio.pdf"
                            download
                            className="underline underline-offset-4 hover:text-foreground transition-colors font-medium"
                        >
                            ดาวน์โหลด PDF
                        </a>
                    </p>
                </motion.div>

                {/* PDF Viewer */}
                <motion.div
                    className="w-full max-w-5xl mx-auto rounded-2xl overflow-hidden border-2 border-foreground/20 shadow-xl bg-card"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={
                        isInView
                            ? { opacity: 1, scale: 1 }
                            : { opacity: 0, scale: 0.97 }
                    }
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    {/* Toolbar */}
                    <div className="flex items-center justify-between px-4 py-3 bg-foreground/5 border-b border-foreground/10">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-mono font-medium text-foreground/70">
                                📄 Plam Portfolio.pdf
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <a
                                href="/plam-portfolio.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-foreground/20 
                                    hover:bg-foreground hover:text-background transition-colors duration-200"
                            >
                                เปิดในแท็บใหม่ ↗
                            </a>
                            <a
                                href="/plam-portfolio.pdf"
                                download
                                className="text-xs font-mono px-3 py-1.5 rounded-lg border border-foreground/20 
                                    hover:bg-foreground hover:text-background transition-colors duration-200"
                            >
                                ดาวน์โหลด ⬇
                            </a>
                        </div>
                    </div>

                    {/* PDF Embed */}
                    <div className="w-full aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4]">
                        <iframe
                            src="/plam-portfolio.pdf"
                            className="w-full h-full"
                            title="Plam Portfolio PDF"
                            style={{ border: "none" }}
                        />
                    </div>

                    {/* Fallback for mobile / unsupported browsers */}
                    <noscript>
                        <div className="p-8 text-center">
                            <p className="text-muted-foreground mb-4">
                                ไม่สามารถแสดง PDF ได้ในเบราว์เซอร์นี้
                            </p>
                            <a
                                href="/plam-portfolio.pdf"
                                download
                                className="inline-block px-6 py-3 rounded-full border-2 border-foreground 
                                    font-semibold hover:bg-foreground hover:text-background transition-colors"
                            >
                                ดาวน์โหลด PDF
                            </a>
                        </div>
                    </noscript>
                </motion.div>
            </motion.div>

            {/* Background decorations - matching existing site style */}
            <motion.div
                className="absolute w-[300px] md:w-[700px] h-[300px] md:h-[700px] bg-radial-[at_25%_25%] to-75% rounded-full rounded-bl-4xl from-[#dddddd] top-40 right-[-100px] opacity-40 -z-10"
                animate={{
                    y: [0, 30, 0],
                    scale: [1, 1.05, 1],
                }}
                transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
            <motion.div
                className="absolute w-[200px] md:w-[500px] h-[200px] md:h-[500px] bg-radial-[at_25%_25%] to-75% rounded-full rounded-bl-4xl from-[#dddddd] bottom-[-50px] left-[-100px] opacity-40 -z-10"
                animate={{
                    y: [0, -20, 0],
                    scale: [1, 1.08, 1],
                }}
                transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}

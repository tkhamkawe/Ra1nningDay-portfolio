"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

export default function ProjectGrid({ projects }) {
    const gridRef = useRef(null);
    const isInView = useInView(gridRef, { once: true, margin: "-100px" });
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
    };
    const itemVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 12 } },
    };

    return (
        <section className="relative py-20">
            <div className="container mx-auto px-4">
                <motion.div ref={gridRef} initial="hidden" animate={isInView ? "visible" : "hidden"} variants={containerVariants}>
                    <motion.div className="flex justify-center mb-12" variants={itemVariants}>
                        <h1 className="font-mono uppercase inline-block pb-2 border-b-4 border-black text-3xl md:text-4xl font-bold text-center">Projects</h1>
                    </motion.div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project) => (
                            <motion.article key={project.id} className="relative group bg-card text-card-foreground border-4 border-foreground p-4 shadow-[8px_8px_0_0_#000] hover:shadow-[12px_12px_0_0_#000] transition-all duration-300" variants={itemVariants}>
                                <div className="relative mb-4 border-2 border-foreground">
                                    <Image src={project.cover_image_url || "/hero.jpg"} alt={project.title} width={400} height={400} className="w-full min-h-[255px] h-auto object-cover grayscale-25 hover:grayscale-0 transition-all duration-500" />
                                </div>
                                <div className="space-y-3">
                                    <h2 className="font-mono text-xl font-bold">{project.title}</h2>
                                    <p className="font-mono text-sm">{project.short_description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies?.map((tech) => <span key={tech} className="font-mono text-xs border-1 border-foreground hover:bg-card hover:text-card-foreground cursor-pointer bg-primary text-primary-foreground px-2 py-1">{tech}</span>)}
                                    </div>
                                    <Link href={`/project/${project.slug}`} className="inline-block mt-4 font-mono text-sm border-2 border-foreground px-4 py-2 hover:bg-primary hover:text-primary-foreground transition-colors duration-300">View Project →</Link>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

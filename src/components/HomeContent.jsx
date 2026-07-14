"use client";

import { Suspense } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Available from "./Available";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";
import Introduce from "./Introduce";

const Quote = dynamic(() => import("./Quote"));
const ProjectGrid = dynamic(() => import("./ProjectGrid"));

export default function HomeContent({ projects }) {
    return (
        <>
            <div className="pt-15 pb-12 md:pb-40 relative">
                <Available />
                <div className="container mx-auto md:px-4 md:pb-0"><div className="grid grid-cols-1 md:grid-cols-2 gap-8"><HeroLeft img="/hero.jpg" /><div className="flex justify-center flex-col"><HeroRight /></div></div></div>
                <motion.div className="absolute w-[500px] h-[500px] bg-radial-[at_25%_25%] to-75% rounded-full rounded-bl-4xl from-[#dddddd] top-0 right-20 opacity-40" initial={{ opacity: 0 }} animate={{ opacity: 0.4, y: [0, -10, 0], scale: [1, 1.1, 1] }} transition={{ opacity: { duration: 0.5 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" }, scale: { duration: 5, repeat: Infinity, ease: "easeInOut" } }} />
                <motion.div className="absolute w-[500px] h-[500px] bg-radial-[at_25%_25%] to-75% rounded-full rounded-bl-4xl from-[#dddddd] top-100 left-[-200] opacity-40" animate={{ y: [0, 30, 0], scale: [1, 1.05, 1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
            </div>
            <Suspense fallback={<div className="h-40" />}><Quote /></Suspense>
            <Suspense fallback={<div className="h-screen" />}><Introduce /></Suspense>
            <Suspense fallback={<div className="h-screen" />}><ProjectGrid projects={projects} /></Suspense>
        </>
    );
}

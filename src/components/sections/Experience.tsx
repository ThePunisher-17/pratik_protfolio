"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SpotlightCard } from "../ui/SpotlightCard";

const experiences = [
    {
        title: "Intern",
        company: "Karbon Business",
        period: "Nov 2025 – Present",
        description: "Contributing to core product development and engineering initiatives.",
        tags: ["Software Engineering", "Product Development"],
    },
    {
        title: "Agentic AI Intern",
        company: "01Crew",
        period: "Dec 2024 – Mar 2025",
        description: "Engineered autonomous workflows using CrewAI and AutoGen. Built systems that parse emails and draft responses automatically for HR/Management.",
        tags: ["Multi-Agent Systems", "Automation", "CrewAI", "AutoGen"],
    },
    {
        title: "ML & Data Science Intern",
        company: "PHN Technology",
        period: "Apr 2023 – Jun 2023",
        description: "Performed EDA and built ML models using Scikit-Learn. Created visualization dashboards with Matplotlib/Seaborn.",
        tags: ["Data Analysis", "Modeling", "Scikit-Learn", "Visualization"],
    },
];

export function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" className="relative py-24" ref={containerRef}>
            <div className="container mx-auto px-4">
                <h2 className="mb-16 text-center text-3xl font-bold text-white md:text-4xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">
                        Experience
                    </span>
                </h2>

                <div className="relative mx-auto max-w-3xl">
                    {/* Vertical Line */}
                    <div className="absolute left-0 top-0 h-full w-0.5 bg-slate-800 md:left-1/2 md:-ml-px">
                        <motion.div
                            style={{ height }}
                            className="absolute top-0 w-full bg-gradient-to-b from-violet-500 via-cyan-400 to-transparent shadow-[0_0_15px_rgba(124,58,237,0.5)]"
                        />
                    </div>

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <div
                                key={index}
                                className={`relative flex flex-col gap-8 md:flex-row ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                    }`}
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-[-5px] top-0 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4] md:left-1/2 md:-ml-1.5" />

                                <div className="ml-6 flex-1 md:ml-0">
                                    <SpotlightCard className="p-6">
                                        <span className="mb-2 inline-block rounded-full bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-400">
                                            {exp.period}
                                        </span>
                                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                                        <p className="mb-4 text-sm text-slate-400">@ {exp.company}</p>
                                        <p className="mb-4 text-slate-300">{exp.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {exp.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded bg-slate-800 px-2 py-1 font-mono text-xs text-slate-300"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </SpotlightCard>
                                </div>
                                <div className="flex-1" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

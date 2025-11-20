"use client";

import React from "react";
import { BentoGrid, BentoGridItem } from "../ui/BentoGrid";
import { Code2, Brain, ScanFace, Eye } from "lucide-react";
import Image from "next/image";

const projects = [
    {
        title: "Echo-CRM",
        description: "A local-first autonomous customer service platform. Replaced cloud dependencies with local LLMs. Handles 75+ concurrent voice users.",
        header: (
            <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-white/5">
                <Image
                    src="/projects/echo-crm.png"
                    alt="Echo-CRM"
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
            </div>
        ),
        icon: <Brain className="h-4 w-4 text-neutral-500" />,
        tech: ["Python", "Ollama", "CrewAI", "Docker"],
        span: 2,
    },
    {
        title: "AI Agent Challenge",
        description: "Coding agent challenge which writes custom parsers for Bank statement PDF extraction and analysis.",
        header: (
            <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-white/5">
                <Image
                    src="/projects/ai-agent.png"
                    alt="AI Agent Challenge"
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
            </div>
        ),
        icon: <Code2 className="h-4 w-4 text-neutral-500" />,
        tech: ["Python", "AI Agents", "PDF Parsing"],
        span: 1,
    },
    {
        title: "Skin Cancer Detection",
        description: "Deep learning model for early-stage skin cancer detection trained on HAM10000 dataset.",
        header: (
            <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-white/5">
                <Image
                    src="/projects/skin-scan.png"
                    alt="Skin Cancer Detection"
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
            </div>
        ),
        icon: <Eye className="h-4 w-4 text-neutral-500" />,
        tech: ["Jupyter", "Deep Learning", "Computer Vision"],
        span: 1,
    },
    {
        title: "Facial Recognition Attendance",
        description: "Real-time facial recognition attendance system built for final year BCA project.",
        header: (
            <div className="relative flex flex-1 w-full h-full min-h-[6rem] rounded-xl overflow-hidden border border-white/5">
                <Image
                    src="/projects/facex.png"
                    alt="Facial Recognition Attendance"
                    fill
                    className="object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
                />
            </div>
        ),
        icon: <ScanFace className="h-4 w-4 text-neutral-500" />,
        tech: ["Python", "OpenCV", "Face Recognition"],
        span: 2,
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-24">
            <div className="container mx-auto px-4">
                <h2 className="mb-16 text-center text-3xl font-bold text-white md:text-4xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">
                        Featured Projects
                    </span>
                </h2>
                <BentoGrid className="max-w-4xl mx-auto">
                    {projects.map((item, i) => (
                        <BentoGridItem
                            key={i}
                            title={item.title}
                            description={
                                <div className="flex flex-col gap-2">
                                    <span>{item.description}</span>
                                    <div className="flex flex-wrap gap-1 mt-2">
                                        {item.tech.map((t) => (
                                            <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-white/70 font-mono">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            }
                            header={item.header}
                            icon={item.icon}
                            className={i === 0 || i === 3 ? "md:col-span-2" : ""}
                            span={item.span}
                        />
                    ))}
                </BentoGrid>
            </div>
        </section>
    );
}

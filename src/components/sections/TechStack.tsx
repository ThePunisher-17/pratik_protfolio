"use client";

import React from "react";
import { motion } from "framer-motion";

const technologies = [
    "Python", "Java", "C++",
    "PyTorch", "TensorFlow", "OpenCV", "CrewAI", "AutoGen", "Ollama", "RAG",
    "Pandas", "NumPy", "Scikit-Learn",
    "Docker", "AWS RDS", "PostgreSQL", "MongoDB",
    "Next.js", "React", "Tailwind CSS"
];

export function TechStack() {
    return (
        <section className="py-20 overflow-hidden bg-slate-950/50">
            <div className="container mx-auto px-4 mb-8">
                <h3 className="text-center text-xl font-semibold text-slate-400 uppercase tracking-widest">
                    Technologies
                </h3>
            </div>

            <div className="relative flex w-full overflow-hidden mask-image-linear-gradient">
                <div className="absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-slate-950 to-transparent" />
                <div className="absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-slate-950 to-transparent" />

                <motion.div
                    className="flex min-w-full shrink-0 gap-8 py-4"
                    animate={{
                        x: ["0%", "-100%"],
                    }}
                    transition={{
                        duration: 30,
                        ease: "linear",
                        repeat: Infinity,
                    }}
                >
                    {[...technologies, ...technologies].map((tech, index) => (
                        <span
                            key={index}
                            className="shrink-0 rounded-full border border-white/10 bg-white/5 px-6 py-3 font-mono text-sm text-cyan-300 backdrop-blur-sm"
                        >
                            {tech}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

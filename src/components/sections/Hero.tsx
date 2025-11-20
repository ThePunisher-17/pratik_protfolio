"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

export function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
            {/* Background Effects */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-slate-950 [background:radial-gradient(125%_125%_at_50%_10%,#020617_40%,#63e_100%)]" />
            <div className="absolute top-0 left-0 right-0 h-[500px] w-full bg-[radial-gradient(circle_500px_at_50%_200px,#7c3aed,transparent)] opacity-20 blur-[100px]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-w-4xl"
            >
                <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-cyan-400">
                    AI & Machine Learning Engineer
                </h2>
                <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl lg:text-8xl">
                    Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-violet-500">Autonomous</span> Minds.
                </h1>
                <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-400 md:text-xl">
                    I am Pratik Deshmukh. Specializing in Agentic Workflows, Computer Vision, and building systems that think.
                </p>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <MagneticButton
                        className="bg-white text-black hover:bg-cyan-50"
                        onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                    >
                        View Projects
                    </MagneticButton>
                    <MagneticButton className="bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm border border-white/10">
                        <FileText className="mr-2 h-4 w-4" /> Download Resume
                    </MagneticButton>
                </div>

                <div className="mt-12 flex items-center justify-center gap-6">
                    {[
                        { icon: Github, href: "https://github.com/ThePunisher-17" },
                        { icon: Linkedin, href: "#" },
                        { icon: Mail, href: "mailto:pratikd170403@gmail.com" },
                    ].map((social, index) => (
                        <motion.a
                            key={index}
                            href={social.href}
                            whileHover={{ scale: 1.1, color: "#06b6d4" }}
                            className="text-slate-400 transition-colors hover:text-cyan-400"
                        >
                            <social.icon className="h-6 w-6" />
                        </motion.a>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { SpotlightCard } from "../ui/SpotlightCard";

export function Education() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <h2 className="mb-16 text-center text-3xl font-bold text-white md:text-4xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-500 to-cyan-400">
                        Education
                    </span>
                </h2>

                <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
                    <SpotlightCard className="p-8">
                        <GraduationCap className="mb-4 h-8 w-8 text-violet-400" />
                        <h3 className="mb-2 text-xl font-bold text-white">MSc in AI & ML</h3>
                        <p className="mb-1 text-cyan-400">CHRIST (Deemed to be University)</p>
                        <p className="text-sm text-slate-400">2026 (Expected)</p>
                    </SpotlightCard>

                    <SpotlightCard className="p-8">
                        <GraduationCap className="mb-4 h-8 w-8 text-cyan-400" />
                        <h3 className="mb-2 text-xl font-bold text-white">BCA</h3>
                        <p className="mb-1 text-violet-400">Sangameshwar College</p>
                        <p className="text-sm text-slate-400">2024</p>
                    </SpotlightCard>
                </div>
            </div>
        </section>
    );
}

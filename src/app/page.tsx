import { Hero } from "@/components/sections/Hero";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Education } from "@/components/sections/Education";

export default function Home() {
    return (
        <main className="min-h-screen bg-slate-950 selection:bg-cyan-500/30">
            <Hero />
            <TechStack />
            <Experience />
            <Projects />
            <Education />

            <footer className="border-t border-white/10 bg-slate-950 py-12 text-center">
                <p className="mb-2 text-slate-400">
                    Designed & Engineered by <span className="text-white">Pratik Deshmukh</span>.
                </p>
                <a
                    href="mailto:pratikd170403@gmail.com"
                    className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                    pratikd170403@gmail.com
                </a>
            </footer>
        </main>
    );
}

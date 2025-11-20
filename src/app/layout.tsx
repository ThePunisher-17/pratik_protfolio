import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { clsx } from "clsx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
    title: "Pratik Deshmukh | AI & ML Engineer",
    description: "Portfolio of Pratik Deshmukh, an AI/ML Engineer specializing in Agentic Workflows and Computer Vision.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <body
                className={clsx(
                    inter.variable,
                    jetbrainsMono.variable,
                    "bg-slate-950 text-white antialiased selection:bg-cyan-500/30"
                )}
            >
                {children}
            </body>
        </html>
    );
}

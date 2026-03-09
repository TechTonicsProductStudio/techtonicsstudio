"use client";

import { motion } from "framer-motion";

export default function ProcessPage() {
    const processes = [
        {
            phase: "01 // Discovery & Architecture",
            title: "Defining the Core MVP",
            description: "We don't build useless features. We work with you to distill your idea down to its most high-impact, revenue-generating core. We diagram the entire architecture, select the exact modern tech stack, and set the sprint roadmap."
        },
        {
            phase: "02 // UI/UX & Prototyping",
            title: "Designing for Conversion",
            description: "We design premium, conversion-optimized interfaces using Figma. No generic templates—everything is custom-tailored to feel like an expensive, Awwwards-winning product from day one."
        },
        {
            phase: "03 // Development Sprints",
            title: "Execution-First Engineering",
            description: "We build asynchronously with massive speed. Relying on Next.js, React, Supabase, and AI logic loops, we engineer the product iteratively. You get staging links every few days to watch the product come to life."
        },
        {
            phase: "04 // QA & Scale Testing",
            title: "Bulletproofing the System",
            description: "Before launch, we rigorously test the product against edge cases, secure the auth endpoints, and ensure database queries are perfectly optimized for scale. No leaking memory or crashing servers."
        },
        {
            phase: "05 // Launch & Iteration",
            title: "Shipping to Production",
            description: "We deploy the application on enterprise-grade infrastructure (Vercel/AWS). But we don't stop there. We monitor active users, set up analytics, and prepare for rapid feature iterations post-launch."
        }
    ];

    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="text-slate-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 w-max">Sprint Methodology</div>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6">Execution <span className="text-slate-500">Protocol.</span></h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        We don't do endless meetings or bloated consulting. We execute. This is our proven engineering protocol for shipping market-ready MVPs fast.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-12">
                    {processes.map((proc, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-10 md:p-14 hover:bg-white/10 transition-colors"
                        >
                            <div className="text-blue-400 font-mono text-xs uppercase tracking-widest mb-4">{proc.phase}</div>
                            <h3 className="text-3xl font-display font-bold mb-6">{proc.title}</h3>
                            <p className="text-slate-400 text-lg leading-relaxed">{proc.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

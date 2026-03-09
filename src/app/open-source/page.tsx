"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function OpenSourcePage() {
    const repos = [
        { name: "TechTonics Boilerplate", desc: "Our internal Next.js + Supabase starter kit packed with custom auth, Resend SMTP, and Stripe.", stars: "100+", tech: "Next.js" },
        { name: "SRM Auth Wrapper", desc: "A headless Puppeteer/Docker script allowing students to programmatically bypass the SRM student portal.", stars: "350+", tech: "Node.js" },
        { name: "Cinematic UI Components", desc: "A raw un-styled collection of our high-end Framer Motion scroll animations and WebGL canvasses.", stars: "50+", tech: "React Three Fiber" }
    ];

    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white uppercase"><span className="text-slate-600">Open</span> Source.</h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        We build on open source, so we give back to it. Here are the tools, boilerplates, and scripts we engineered internally, now available to the grid.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {repos.map((repo, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-black border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-colors group cursor-pointer flex flex-col justify-between min-h-[250px]"
                        >
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <Github className="w-8 h-8 text-white group-hover:text-blue-400 transition-colors" />
                                    <ExternalLink className="w-4 h-4 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{repo.name}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed font-light mb-6">{repo.desc}</p>
                            </div>
                            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-500">
                                <span className="text-blue-400">{repo.tech}</span>
                                <span>{repo.stars} ★</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

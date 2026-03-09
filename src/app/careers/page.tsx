"use client";

import { motion } from "framer-motion";

export default function CareersPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white uppercase">Careers.</h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        We don't hire 9-to-5 employees who just want to clock in. We hire builders obsessed with extreme engineering and perfect UI.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                    <div className="bg-white/5 border border-white/10 p-10 rounded-3xl">
                        <h2 className="text-2xl font-bold text-white mb-4">Full Stack Product Engineer</h2>
                        <ul className="text-slate-400 space-y-3 mb-8 text-sm font-light">
                            <li>• Architect robust Next.js / Supabase systems</li>
                            <li>• Build high-converting, animated React Frontends</li>
                            <li>• Integrate complex LLM algorithms</li>
                            <li>• Autonomously own end-to-end scope</li>
                        </ul>
                        <button className="px-6 py-2 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors w-max">Apply Now</button>
                    </div>

                    <div className="bg-white/5 border border-white/10 p-10 rounded-3xl opacity-50 relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
                            <span className="border border-white/20 bg-black/50 backdrop-blur-md px-4 py-2 text-xs font-bold tracking-widest uppercase">Position Filled</span>
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-4">Creative 3D UI Developer</h2>
                        <ul className="text-slate-400 space-y-3 mb-8 text-sm font-light">
                            <li>• Build advanced GSAP ScrollTrigger timelines</li>
                            <li>• Write custom WebGL shaders</li>
                            <li>• Optimize Three.js memory footprints</li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-slate-500 font-light max-w-lg mx-auto italic text-sm border-t border-white/10 pt-10">
                    "Even if there is no open role, if you are an exceptional talent studying at SRM or anywhere in Chennai, send your GitHub or Portfolio array to ramanujpatro07@gmail.com."
                </div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";

export default function VenturesPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20 text-center">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white">TechTonics Ventures.</h1>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        We invest engineering capital instead of cash. For elite early-stage founders, we build your MVP in exchange for equity.
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/20 rounded-3xl p-10 md:p-16 text-center">
                    <h2 className="text-3xl font-display font-bold text-white mb-6">Sweat Equity Partnerships</h2>
                    <p className="text-slate-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
                        Raising pre-seed capital just to pay an expensive development agency is fundamentally broken. By the time you launch, you've lost months and given up significant board control to non-technical angels.
                        <br /><br />
                        Instead, we partner as your interim CTO and technical co-founders. We architect, build, and deploy the phase-1 product in exchange for standard advisor/co-founder equity schedules.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-12">
                        <div className="bg-black/50 border border-white/5 p-6 rounded-xl">
                            <h3 className="text-white font-bold mb-2">1. Pitch Us</h3>
                            <p className="text-slate-500 text-sm">Submit your deck and Figma wireframes. We evaluate market size and feasibility.</p>
                        </div>
                        <div className="bg-black/50 border border-white/5 p-6 rounded-xl">
                            <h3 className="text-white font-bold mb-2">2. Term Sheet</h3>
                            <p className="text-slate-500 text-sm">We agree on equity percentage (usually 5-15%) bound to technical milestones.</p>
                        </div>
                        <div className="bg-black/50 border border-white/5 p-6 rounded-xl">
                            <h3 className="text-white font-bold mb-2">3. Execute</h3>
                            <p className="text-slate-500 text-sm">We build the MVP in 6 weeks, secure your first 100 users, and hand over the keys.</p>
                        </div>
                    </div>

                    <a href="mailto:ramanujpatro07@gmail.com?subject=Ventures Application" className="inline-block px-10 py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.2)]">Submit Your Deck</a>
                </motion.div>
            </div>
        </div>
    );
}

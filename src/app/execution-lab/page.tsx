"use client";

import { motion } from "framer-motion";

export default function ExecutionLabPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen relative">
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20 text-center">
                    <div className="text-blue-400 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-6 w-max mx-auto px-4 py-2 rounded-full border border-blue-400/30 bg-blue-400/10">Initiative</div>
                    <h1 className="font-display text-4xl md:text-7xl font-bold tracking-tighter mb-8 text-white">SRM AI Execution Lab.</h1>
                    <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto leading-relaxed font-light">
                        Student-Led • Execution-First • Impact-Driven
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-400 text-lg font-light leading-relaxed">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
                        <h2 className="text-white text-3xl font-display font-bold">The Proposition</h2>
                        <p>We are not proposing another student club that talks about AI. We are proposing one that builds with it.</p>
                        <p>The Proposed SRM AI Execution Lab is a structured, execution-first initiative at SRMIST. It bridges academic learning and real-world AI delivery through live projects, startup support, and extreme sprint-based collaboration.</p>
                        <p>Whether you're a student with a startup concept, a team with a problem statement, or an organization exploring applied AI — we execute and deliver.</p>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6 bg-white/5 border border-white/10 p-8 rounded-2xl glass-light">
                        <h2 className="text-white text-2xl font-display font-bold">Core Directives</h2>
                        <ul className="space-y-4 text-sm mt-6">
                            <li className="flex gap-4 items-start"><span className="text-blue-400 font-bold">01</span><span>Turn abstract concepts into functional AI systems within strict, corporate-level timelines.</span></li>
                            <li className="flex gap-4 items-start"><span className="text-blue-400 font-bold">02</span><span>Provide engineering horsepower to dorm-room startups at SRM.</span></li>
                            <li className="flex gap-4 items-start"><span className="text-blue-400 font-bold">03</span><span>Train the absolute best subset of builders to operate indistinguishably from Senior Engineers.</span></li>
                        </ul>
                        <div className="mt-8 pt-6 border-t border-white/10">
                            <button className="w-full py-4 bg-white text-black font-bold uppercase tracking-widest text-xs rounded hover:bg-slate-200 transition-colors">Apply for the Lab</button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

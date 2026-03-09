"use client";

import { motion } from "framer-motion";

export default function ManifestoPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen relative overflow-hidden">
            <div className="max-w-4xl mx-auto relative z-10 text-slate-400">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="text-white font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-8 border border-white/20 px-4 py-2 rounded-full w-max">The Movement</div>
                    <h1 className="font-display text-5xl md:text-8xl font-black tracking-tighter mb-10 text-white uppercase leading-[0.9]">
                        Execute <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-white">Or Die.</span>
                    </h1>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-12 text-xl md:text-3xl font-light leading-relaxed tracking-tight text-white/80">
                    <p>
                        The tech industry is drowning in talk. Too many consultants. Too many meetings. Too many slide decks outlining what <span className="text-white font-bold">could</span> be built.
                    </p>
                    <p>
                        We started TechTonics because we got tired of watching founders burn their runway on bloated development agencies that take 6 months to ship a simple authentication flow.
                    </p>
                    <p>
                        We believe in <span className="text-blue-400 font-bold italic">The Sprint</span>.
                    </p>
                    <p>
                        We believe that code left un-shipped is useless. We believe that an MVP should be in the hands of users within 30 days, not 30 weeks. We believe in harnessing raw, cutting-edge AI to automate the mundane so we can engineer the extraordinary.
                    </p>
                    <p className="text-3xl md:text-5xl font-display font-bold text-white uppercase tracking-tighter pt-12 border-t border-white/10">
                        We are not an agency. <br />We are an execution engine.
                    </p>
                </motion.div>
            </div>

            {/* Background typographic noise */}
            <div className="absolute top-0 right-0 opacity-5 pointer-events-none text-[20rem] font-black uppercase leading-none overflow-hidden h-full flex flex-col justify-between hidden lg:flex select-none">
                <span>BUILD</span>
                <span>FAST</span>
                <span>SHIP</span>
            </div>
        </div>
    );
}

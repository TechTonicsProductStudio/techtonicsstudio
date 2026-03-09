"use client";

import { motion } from "framer-motion";

export default function StackPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-5xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white uppercase overflow-hidden">
                        <span className="block text-slate-600 font-mono text-xl tracking-widest mb-4">SYSTEM_ARCHITECTURE</span>
                        The Stack.
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        We don't use legacy enterprise systems like Java/Spring or bloated WordPress templates. We use the absolute bleeding-edge meta-frameworks because speed and runtime performance dictate startup survival.
                    </p>
                </motion.div>

                <div className="space-y-16">
                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">Frontend / Presentation Layer</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {["Next.js 15 (App Router)", "React 19", "Tailwind CSS", "Framer Motion", "GSAP ScrollTrigger", "Three.js & Canvas", "Lucide Icons", "Radix UI"].map((item, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl text-center font-bold text-sm tracking-wide text-slate-300 hover:bg-white/10 transition-colors">{item}</div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">Backend / Infrastructure</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {["Node.js (Vercel Edge)", "Supabase (PostgreSQL)", "Prisma ORM", "Redis Caching", "Resend (SMTP)", "Stripe Payments", "Puppeteer (Auth/Scraping)", "Vercel Blob Storage"].map((item, i) => (
                                <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl text-center font-bold text-sm tracking-wide text-slate-300 hover:bg-white/10 transition-colors">{item}</div>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 border-b border-white/10 pb-4">AI / Logic Algorithms</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {["OpenAI GPT-4o API", "Anthropic Claude 3.5 Sonnet", "LangChain Vector Logic", "Pinecone Vector DB", "Vercel AI SDK"].map((item, i) => (
                                <div key={i} className="bg-blue-500/10 border border-blue-500/30 p-4 rounded-xl text-center font-bold text-sm tracking-wide text-blue-300 hover:bg-blue-500/20 transition-colors">{item}</div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const faqs = [
    {
        q: "How fast can you build an MVP?",
        a: "Typically 4-8 weeks depending on complexity. We use modern stacks like Next.js and Supabase which give us a massive head start on infrastructure, allowing us to focus entirely on your core product logic."
    },
    {
        q: "Do you design the UI/UX as well?",
        a: "Yes. Every product we build includes custom tailored, high-end UI/UX design. We don't use generic templates. We build from scratch in Figma before writing a single line of React code."
    },
    {
        q: "Who owns the Intellectual Property (IP)?",
        a: "You do. 100%. Once the final milestone is completed and paid, the complete source code, Figma files, and infrastructure environments are securely transferred directly into your accounts."
    },
    {
        q: "Do you take equity or just cash?",
        a: "We operate on a standard cash/sprint contract model for most projects. However, for highly selective early-stage ventures built by SRM founders, we sometimes negotiate hybrid cash/equity deals."
    },
    {
        q: "What happens after the MVP launches?",
        a: "During the first 30 days post-launch we monitor everything to squash any wild edge-case bugs for free. After that, we can either transition to a retainer for building version 2, or hand off the stable codebase to your internal hires."
    }
];

export default function FAQPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="text-slate-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 w-max">Founder Inquiries</div>
                    <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6">Common Questions.</h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        Answers to the logistics of working with TechTonics. Everything you need to know about pricing, IP, and timelines.
                    </p>
                </motion.div>

                <div className="flex flex-col gap-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden cursor-pointer"
                            onClick={() => setOpenIndex(index === openIndex ? null : index)}
                        >
                            <div className="p-8 flex justify-between items-center text-lg md:text-xl font-bold font-display hover:bg-white/5 transition-colors">
                                {faq.q}
                                <span className="text-2xl text-slate-500 font-light">{index === openIndex ? "-" : "+"}</span>
                            </div>
                            {index === openIndex && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    className="px-8 pb-8 text-slate-400 text-base md:text-lg leading-relaxed border-t border-white/10 pt-6 mx-4"
                                >
                                    {faq.a}
                                </motion.div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

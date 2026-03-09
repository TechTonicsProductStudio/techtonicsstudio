"use client";

import { HeroContent, Services, Projects, TrustBand } from "@/components/Sections";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
    return (
        <div className="w-full">
            <HeroContent />
            <TrustBand />

            <div className="bg-gradient-to-b from-transparent via-black to-black relative z-10 pt-32">
                <Services />
                <div className="flex justify-center pb-32">
                    <Link href="/services" className="flex items-center gap-2 text-white hover:text-slate-300 font-bold uppercase tracking-widest text-xs border border-white/10 px-8 py-4 rounded-full glass hover:bg-white/5 transition-all">
                        View All Services <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>

                <Projects />
                <div className="flex justify-center pb-32">
                    <Link href="/work" className="flex items-center gap-2 text-white hover:text-slate-300 font-bold uppercase tracking-widest text-xs border border-white/10 px-8 py-4 rounded-full glass hover:bg-white/5 transition-all">
                        View Full Portfolio <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}

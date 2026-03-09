"use client";

import Link from "next/link";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-6 glass-light backdrop-blur-xl border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-xs rounded-sm group-hover:scale-110 transition-transform">TT</div>
                <span className="font-display text-xl font-bold tracking-tight text-white hidden sm:block">TechTonics.</span>
            </Link>
            <div className="hidden lg:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                <Link href="/manifesto" className="hover:text-white transition-colors">Manifesto</Link>
                <Link href="/studio" className="hover:text-white transition-colors">Studio</Link>
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                <Link href="/process" className="hover:text-white transition-colors">Process</Link>
                <Link href="/work" className="hover:text-white transition-colors">Portfolio</Link>
            </div>
            <Link href="/contact" className="px-6 py-3 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider hover:bg-slate-200 hover:scale-105 transition-all shadow-xl">
                Initiate Project
            </Link>
        </nav>
    );
}

export function Footer() {
    return (
        <footer className="pt-32 pb-16 px-6 md:px-12 bg-[#050505] relative z-20 border-t border-white/5 text-slate-400">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">
                <div className="lg:col-span-2">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-white text-black font-bold flex items-center justify-center text-sm rounded-sm">TT</div>
                        <span className="font-display font-medium text-white text-2xl tracking-tighter">TechTonics.</span>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed mb-8 text-slate-500 font-light text-balance">
                        A focused engineering studio building scalable digital products, automated systems, and market-ready MVPs for modern startups. We do not just write code—we execute.
                    </p>
                    <div className="flex gap-6 font-bold text-[10px] uppercase tracking-widest text-slate-500">
                        <a href="https://linkedin.com/in/ramanujpatro/" target="_blank" className="hover:text-white transition-colors">LinkedIn</a>
                        <a href="https://twitter.com" target="_blank" className="hover:text-white transition-colors">Twitter (X)</a>
                        <a href="mailto:ramanujpatro07@gmail.com" className="hover:text-white transition-colors">Email Us</a>
                    </div>
                </div>

                <div className="flex flex-col gap-4 text-xs font-semibold tracking-[0.1em] text-slate-500">
                    <h4 className="text-white mb-4 uppercase tracking-[0.2em] text-[10px]">The Studio</h4>
                    <Link href="/manifesto" className="hover:text-white transition-colors w-max">Manifesto</Link>
                    <Link href="/studio" className="hover:text-white transition-colors w-max">Who We Are</Link>
                    <Link href="/process" className="hover:text-white transition-colors w-max">Sprint Methodology</Link>
                    <Link href="/careers" className="hover:text-white transition-colors w-max flex gap-2 items-center">Careers <span className="text-[9px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-sm">HIRING</span></Link>
                    <Link href="/contact" className="hover:text-white transition-colors w-max">Contact Team</Link>
                </div>

                <div className="flex flex-col gap-4 text-xs font-semibold tracking-[0.1em] text-slate-500">
                    <h4 className="text-white mb-4 uppercase tracking-[0.2em] text-[10px]">Operations</h4>
                    <Link href="/services" className="hover:text-white transition-colors w-max">Our Services</Link>
                    <Link href="/work" className="hover:text-white transition-colors w-max">Portfolio & Case Studies</Link>
                    <Link href="/execution-lab" className="hover:text-white transition-colors w-max border-b border-transparent hover:border-white">SRM Execution Lab</Link>
                    <Link href="/ventures" className="hover:text-white transition-colors w-max">Startup Ventures</Link>
                    <Link href="/open-source" className="hover:text-white transition-colors w-max">Open Source Git</Link>
                    <Link href="/stack" className="hover:text-white transition-colors w-max">Tech Architecture</Link>
                </div>

                <div className="flex flex-col gap-4 text-xs font-semibold tracking-[0.1em] text-slate-500">
                    <h4 className="text-white mb-4 uppercase tracking-[0.2em] text-[10px]">Legal & Trust</h4>
                    <Link href="/faq" className="hover:text-white transition-colors w-max">Founder FAQ</Link>
                    <Link href="/privacy" className="hover:text-white transition-colors w-max">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-white transition-colors w-max">Terms of Service</Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] md:text-[11px] uppercase tracking-widest text-slate-600 font-medium">
                <div>© 2026 TechTonics Studio. A modern movement.</div>
                <div className="mt-4 md:mt-0">
                    <span>Built by Founders, for Founders — SRMIST</span>
                </div>
            </div>
        </footer>
    );
}

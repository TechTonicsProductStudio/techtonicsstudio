"use client";

import Link from "next/link";
import { useRef } from "react";

import { motion, useScroll, useTransform } from "framer-motion";
import { Cpu, Globe, Rocket, Code, Zap, CheckCircle2, Layout, Database, Server, LineChart, Linkedin, Mail, ExternalLink } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 glass-light backdrop-blur-xl border-b border-white/5">
            <div className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-xs rounded-sm group-hover:scale-110 transition-transform">TT</div>
                <span className="font-display text-xl font-bold tracking-tight text-white">TechTonics.</span>
            </div>
            <div className="hidden md:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
                <a href="#about" className="hover:text-white transition-colors">Studio</a>
                <a href="#services" className="hover:text-white transition-colors">Services</a>
                <a href="#work" className="hover:text-white transition-colors">Portfolio</a>
                <a href="#process" className="hover:text-white transition-colors">Approach</a>
            </div>
            <a href="#contact" className="px-6 py-2.5 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider hover:bg-slate-200 transition-all shadow-xl">
                Initiate
            </a>
        </nav>
    );
}

export function HeroContent() {
    const ref = useRef(null);
    const { scrollY } = useScroll();

    // Animate opacity, Y position, and subtle scale based on window scroll
    const opacity = useTransform(scrollY, [0, 400], [1, 0]);
    const yTransform = useTransform(scrollY, [0, 400], [0, 150]);
    const scale = useTransform(scrollY, [0, 400], [1, 0.95]);

    const titleWords = "Building MVPs & AI Tools".split(" ");

    const containerVars = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const wordVars = {
        hidden: { y: "130%", opacity: 0, rotateZ: 4 },
        show: { y: "0%", opacity: 1, rotateZ: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } }
    };

    return (
        <section className="relative min-h-[100vh] flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden perspective-[1000px]">
            <motion.div
                ref={ref}
                style={{ opacity, y: yTransform, scale }}
                className="w-full max-w-[95vw] xl:max-w-7xl will-change-transform z-10"
            >
                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }} className="text-slate-400 font-bold tracking-[0.2em] text-[10px] md:text-xs uppercase mb-10 flex items-center justify-center gap-4">
                    <span className="hidden md:block w-16 h-[1px] bg-slate-600"></span>
                    TechTonics Product Studio
                    <span className="hidden md:block w-16 h-[1px] bg-slate-600"></span>
                </motion.div>

                <motion.h1
                    variants={containerVars}
                    initial="hidden"
                    animate="show"
                    className="font-display text-[8vw] sm:text-[6vw] lg:text-7xl xl:text-[6.5rem] font-bold mb-10 tracking-tighter leading-[1.05] mx-auto w-full whitespace-nowrap"
                >
                    <span className="block overflow-hidden pb-2 w-full">
                        {titleWords.map((word, i) => (
                            <motion.span key={i} variants={wordVars} className="inline-block mr-2 md:mr-4 origin-bottom-left drop-shadow-2xl">{word}</motion.span>
                        ))}
                    </span>
                    <span className="block overflow-hidden pb-4 w-full">
                        <motion.span variants={wordVars} className="inline-block mr-2 md:mr-4 origin-bottom-left drop-shadow-2xl">for</motion.span>
                        <motion.span variants={wordVars} className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white origin-bottom-left drop-shadow-none">Modern Startups.</motion.span>
                    </span>
                </motion.h1>

                <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }} className="text-lg md:text-2xl text-slate-400 mb-14 max-w-3xl mx-auto leading-relaxed font-light">
                    We help founders turn ideas into scalable digital products. We don't just write code—we build products that solve real problems and drive exponential growth.
                </motion.p>

                <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <Link href="/work" className="w-full sm:w-auto px-12 py-5 rounded-full bg-white hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] text-black font-bold transition-all text-xs uppercase tracking-[0.2em] relative overflow-hidden group">
                        <span className="relative z-10 group-hover:text-black transition-colors">View Our Work</span>
                    </Link>
                    <Link href="/contact" className="w-full sm:w-auto px-12 py-5 rounded-full glass border border-white/10 text-white font-bold hover:bg-white/10 hover:border-white/30 transition-all text-xs uppercase tracking-[0.2em] shadow-xl">
                        Schedule a Call
                    </Link>
                </motion.div>
            </motion.div>
        </section>
    );
}

export function TrustBand() {
    const metrics = [
        { label: "MVPs Launched", value: "6+" },
        { label: "Active Users Served", value: "1.2k+" },
        { label: "IP Ownership", value: "100%" },
        { label: "Staging Updates", value: "Weekly" }
    ];

    return (
        <section className="relative z-10 w-full border-y border-white/10 bg-black/40 backdrop-blur-3xl py-12 overflow-hidden">
            <div className="max-w-7xl mx-auto px-8 w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
                {metrics.map((metric, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        className="flex flex-col items-center justify-center w-full pt-8 md:pt-0"
                    >
                        <div className="font-display font-bold text-4xl lg:text-5xl text-white mb-2 tracking-tighter">{metric.value}</div>
                        <div className="text-[10px] lg:text-xs text-slate-500 font-bold uppercase tracking-[0.2em]">{metric.label}</div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export function WhoWeAre() {
    return (
        <section id="about" className="py-32 px-8 border-y border-white/5 bg-black/50 relative z-10 glass-light">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-8 text-white tracking-tight">More than developers. <br className="hidden md:block" /><span className="text-slate-600">We're product engineers.</span></h2>
                <div className="text-slate-400 text-lg leading-relaxed font-light space-y-6 max-w-2xl mx-auto">
                    <p>
                        We are a startup product studio that helps founders build MVPs and AI-powered tools quickly. Our team has delivered 6 successful projects spanning education, AI, fintech, and civic tech.
                    </p>
                    <p>
                        Our flagship, Rydin—a campus cab pooling app—serves 1,200+ active users. This proven track record makes us more than developers: we understand the startup lifecycle, lean methodologies, and the sheer importance of speed.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function Services() {
    const services = [
        {
            title: "Startup MVP Development",
            desc: "For founders who need to launch fast and validate ideas. SaaS dashboards, marketplaces, mobile-optimized apps, internal tools.",
            icon: <Rocket className="w-6 h-6 text-white" />,
        },
        {
            title: "AI Automation for Businesses",
            desc: "Boost efficiency with AI customer support bots, sales automation, lead generation systems, and custom workflow optimization.",
            icon: <Cpu className="w-6 h-6 text-slate-400" />,
        },
        {
            title: "Product Engineering Partner",
            desc: "End-to-end development, architecture planning, and ongoing feature maintenance for startups without a technical co-founder.",
            icon: <Code className="w-6 h-6 text-white" />,
        },
        {
            title: "Startup Tech Audit",
            desc: "Performance optimization, bottleneck identification, security assessments, and 10x-100x scalability planning for funded startups.",
            icon: <LineChart className="w-6 h-6 text-slate-400" />,
        },
        {
            title: "AI Feature Integration",
            desc: "Add intelligence to your existing SaaS via AI copilots, recommendation engines, Document AI, and RAG chatbots.",
            icon: <Zap className="w-6 h-6 text-white" />,
        },
        {
            title: "MVP in 30 Days Package",
            desc: "A productized offering to launch fast. Includes UI design, REST APIs, CI/CD, and basic AI integration—ready in a month.",
            icon: <CheckCircle2 className="w-6 h-6 text-slate-400" />,
        },
    ];

    return (
        <section id="services" className="py-32 px-8">
            <div className="max-w-7xl mx-auto text-center mb-24">
                <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">What We Do</div>
                <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 tracking-tighter text-white">Six specialized <span className="text-slate-500">services.</span></h2>
                <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed font-light">Comprehensive solutions designed for startups at different stages—from early-stage founders to funded companies seeking scale.</p>
            </div>
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ y: -8 }}
                        className="glass p-8 rounded-[2rem] group cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500"
                    >
                        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/10 transition-all">
                            {service.icon}
                        </div>
                        <h3 className="font-display text-xl font-bold mb-4 text-white leading-tight">{service.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed font-light">{service.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export function Projects() {
    const projects = [
        {
            name: "Rydin",
            tagline: "Campus Cab Pooling App",
            desc: "Built by SRM students for SRM students. Rydin is a highly scalable, peer-to-peer transit network that transforms university mobility. It features a custom smart matching algorithm that groups co-travelers based on precise route alignments, cutting cab costs by up to 3×. It includes real-time shuttle schedule integration, flight/train co-traveler synchronization, and a dedicated girls-only ride mode for enhanced safety and security. Scaled to over 1,200+ active users processing daily requests concurrently without latency.",
            tech: ["Mobile", "Matching Algo", "Safety Mode"],
            stats: "1,200+ Active Users",
            url: "https://rydin.vercel.app"
        },
        {
            name: "Synapse",
            tagline: "AI Code Refactoring Engine",
            desc: "A production-grade VS Code extension that leverages foundational LLMs to serve as a comprehensive code quality gatekeeper. It performs deep Abstract Syntax Tree (AST) parsing, identifying over 40 distinct architectural smells, vulnerabilities, and inefficiencies. The engine provides context-aware, repository-level intelligence, scoring refactoring suggestions by their potential risk and impact. Built on top of Gemini/OpenRouter with a highly optimized Node.js orchestration backend.",
            tech: ["VS Code Ext", "OpenRouter", "AST Parsing"],
            stats: "Live Extension",
            url: "https://synapserefactor.vercel.app"
        },
        {
            name: "Quizito",
            tagline: "AI-Powered Multiplayer Learning",
            desc: "A lightning-fast, real-time multiplayer platform that dynamically generates competitive learning arenas. Users can upload any static material—PDFs, raw audio buffers, or unstructured text—and Quizito's pipeline instantaneously parses, vectorizes, and generates high-fidelity quiz mechanics. It supports hundreds of concurrent connected players with ultra-low latency WebSocket streaming via Socket.io, adaptive competitive algorithms, and localization bridging 12 Indian languages.",
            tech: ["React", "Node.js", "Socket.io"],
            stats: "12 Indian Languages",
            url: "https://quizito-frontend.onrender.com"
        },
        {
            name: "Saarthi AI",
            tagline: "Government Scheme Recommender",
            desc: "An advanced AI-powered platform designed to act as a bridge between complex civic infrastructure and end-users. It radically simplifies massive governmental datasets, utilizing dynamic user profiling and semantic matching algorithms to accurately surface eligible schemes. Optimized for last-mile accessibility and built for maximum civic impact, the platform cuts through bureaucratic red tape to provide actionable, personalized insights entirely in 12 regional dialects.",
            tech: ["AI Matchmaking", "Civic Tech", "NLP"],
            stats: "Impact At Scale",
            url: "https://ainternnn.netlify.app"
        },
        {
            name: "FinSage AI",
            tagline: "Intelligent Financial Dashboard",
            desc: "A comprehensive, AI-driven personal finance operating system that autonomously processes, tracks, and categorizes capital flow. The dashboard goes beyond static graphing; it utilizes predictive modeling to suggest smart investment vehicles, optimize credit utilization, and establish dynamic goal-setting perimeters. The entire ecosystem is deployed on a highly secure, scalable Supabase edge infrastructure with a perfectly responsive React presentation layer.",
            tech: ["React", "TypeScript", "Supabase", "AI"],
            stats: "Autonomous Insights",
            url: "https://finsage-aipowered.vercel.app"
        },
        {
            name: "Shri Ram Journey",
            tagline: "Digital Ramayana Pilgrimage",
            desc: "A massive, immersive digital twin platform mapping over 45 sacred Ramayana sites across three countries. It features a bespoke WebGL-accelerated 3D viewer for spatial interaction, Augmented Reality (AR) artifacts, and a custom AI itinerary planner capable of handling complex multivariable tourism logistics. Fully bilingual, equipped with streaming digital pooja integration, and rendering interactive models flawlessly via the browser.",
            tech: ["3D / WebGL", "AR / VR", "AI Planner"],
            stats: "Immersive WebGL",
            url: "https://shriramjourney.com/"
        }
    ];

    return (
        <section id="work" className="py-32 px-8 bg-[#030303] border-y border-white/5 relative z-10">
            <div className="max-w-7xl mx-auto mb-32 flex flex-col items-center text-center">
                <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Our Projects Portfolio</div>
                <h2 className="font-display text-4xl md:text-7xl font-bold mb-6 tracking-tighter text-white">Real <span className="text-slate-500">Products.</span></h2>
                <p className="text-slate-500 max-w-2xl text-lg font-light">Showcasing our versatility across real-time systems, AI, scale, and full-stack architecture.</p>
            </div>

            <div className="max-w-6xl mx-auto flex flex-col gap-10 lg:gap-0 relative">
                {projects.map((project, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="lg:sticky lg:h-[70vh] flex flex-col justify-center"
                        style={{ top: `calc(15vh + ${i * 40}px)`, zIndex: i + 10 }}
                    >
                        <div className="glass p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-[0_-20px_40px_rgba(0,0,0,0.5)] md:shadow-2xl flex flex-col md:flex-row gap-12 justify-between items-center w-full bg-[#0a0a0a] relative overflow-hidden group">

                            {/* Subtle animated gradient background */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-slate-800/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />

                            <div className="flex-1 relative z-10 w-full">
                                <div className="text-white/40 font-bold tracking-[0.2em] text-[10px] uppercase mb-6 flex items-center gap-3">
                                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                                    {project.tagline}
                                    <span className="text-white/20 px-2">|</span>
                                    <span className="text-white/30 tracking-widest">{String(i + 1).padStart(2, '0')}/06</span>
                                </div>
                                <h3 className="font-display text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-500 transition-all duration-500">{project.name}</h3>
                                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light mb-10 max-w-xl">
                                    {project.desc}
                                </p>

                                <div className="flex flex-wrap gap-3 mb-10 md:mb-0">
                                    {project.tech.map((t, ii) => (
                                        <span key={ii} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-[11px] uppercase tracking-[0.1em] font-medium text-white/60">{t}</span>
                                    ))}
                                </div>
                            </div>

                            <div className="md:w-72 flex flex-col gap-6 relative z-10 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-10 w-full flex-shrink-0">
                                <div>
                                    <div className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold mb-2">Key Metric</div>
                                    <div className="text-2xl font-display font-bold text-white tracking-tight">{project.stats}</div>
                                </div>

                                <Link href={"/work/" + project.name.toLowerCase().replace(/\s+/g, '-')} className="mt-4 w-full group/btn flex items-center justify-between px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white hover:text-black transition-all">
                                    <span className="font-bold tracking-wider text-xs uppercase">View Case Study</span>
                                    <ExternalLink className="w-4 h-4 text-slate-500 group-hover/btn:text-black transition-colors" />
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            {/* Additional padding to let the last card scroll properly */}
            <div className="hidden lg:block h-[30vh]"></div>
        </section>
    );
}

export function Approach() {
    const steps = [
        { name: "Discovery", desc: "Understanding goals, users, and technical specs." },
        { name: "Prototyping", desc: "Quick iterations and feedback loops." },
        { name: "Development", desc: "Clean, scalable code with vast testing." },
        { name: "Launch", desc: "Get to market quickly, iterate fast." },
        { name: "Support", desc: "Continuous improvement & scaling." },
    ];

    return (
        <section id="process" className="py-40 px-8 relative bg-black">
            <div className="max-w-7xl mx-auto text-center mb-32">
                <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Our Methodology</div>
                <h2 className="font-display text-4xl font-bold mb-6 tracking-tight text-white">Balancing speed <br className="hidden md:block" /><span className="text-slate-500">with quality.</span></h2>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-0 relative">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2 hidden md:block" />
                {steps.map((step, i) => (
                    <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        className="relative z-10 p-6 flex flex-col items-center group cursor-default"
                    >
                        <div className="w-16 h-16 rounded-full glass flex items-center justify-center font-display font-bold text-xl mb-6 border-white/5 group-hover:border-white/20 group-hover:text-white transition-all text-slate-600 bg-black">
                            {String(i + 1).padStart(2, '0')}
                        </div>
                        <h4 className="font-bold mb-3 text-sm text-white text-center uppercase tracking-widest">{step.name}</h4>
                        <p className="text-slate-500 text-[11px] text-center leading-relaxed px-2 font-light">{step.desc}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export function TechStack() {
    const categories = [
        { name: "Frontend", tools: ["React", "Next.js", "TypeScript", "Tailwind CSS"], icon: <Layout className="w-5 h-5" /> },
        { name: "Backend", tools: ["Node.js", "Python", "FastAPI", "GraphQL"], icon: <Server className="w-5 h-5" /> },
        { name: "Database", tools: ["PostgreSQL", "MongoDB", "Redis", "Supabase"], icon: <Database className="w-5 h-5" /> },
        { name: "AI & ML", tools: ["OpenAI", "LangChain", "Vector DBs", "Custom ML"], icon: <Cpu className="w-5 h-5" /> },
        { name: "Cloud & DevOps", tools: ["AWS", "Vercel", "Docker", "CI/CD"], icon: <Globe className="w-5 h-5" /> },
    ];

    return (
        <section className="py-32 px-8 border-y border-white/5 bg-[#030303]">
            <div className="max-w-7xl mx-auto text-center mb-20">
                <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Technology Stack</div>
                <h2 className="font-display text-4xl font-bold mb-4 text-white hover:text-white/80 transition-colors">Modern & Proven</h2>
                <p className="text-slate-500 text-lg font-light max-w-xl mx-auto">Technologies that enable extremely fast development and robust scaling.</p>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {categories.map((cat, i) => (
                    <motion.div key={i} className="glass p-6 rounded-[1.5rem] border-white/5 focus-within:border-white/20 hover:border-white/20 transition-all">
                        <div className="text-white mb-6 bg-white/5 w-10 h-10 rounded-lg flex items-center justify-center">{cat.icon}</div>
                        <h4 className="text-white font-bold mb-4 text-xs uppercase tracking-widest">{cat.name}</h4>
                        <ul className="space-y-3">
                            {cat.tools.map((tool, ii) => (
                                <li key={ii} className="text-slate-400 text-[13px] font-light tracking-wide">{tool}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

export function Philosophy() {
    return (
        <section className="py-40 px-8 bg-[#050505]">
            <div className="max-w-5xl mx-auto text-center">
                <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Why Work With Us</div>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-10 tracking-tight text-white">What Makes Us <span className="text-slate-600">Different</span></h2>
                <p className="text-slate-500 text-lg leading-relaxed mb-20 font-light max-w-2xl mx-auto">
                    Unlike generic development agencies, we understand the startup journey because we're living it ourselves. We treat your product like our own.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <div className="p-8 glass rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                        <h4 className="font-bold mb-3 text-white text-lg">Speed to Market</h4>
                        <p className="text-slate-500 leading-relaxed font-light text-sm">We understand the sheer importance of moving fast in the startup ecosystem.</p>
                    </div>
                    <div className="p-8 glass rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                        <h4 className="font-bold mb-3 text-white text-lg">Cost-Effective Excellence</h4>
                        <p className="text-slate-500 leading-relaxed font-light text-sm">High-quality, production-ready development without the massive enterprise agency overhead.</p>
                    </div>
                    <div className="p-8 glass rounded-[2.5rem] border-white/5 hover:border-white/10 transition-all">
                        <h4 className="font-bold mb-3 text-white text-lg">Long-Term Partnership</h4>
                        <p className="text-slate-500 leading-relaxed font-light text-sm">We're not just here for a single contract—we want to scale and grow right alongside you.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Contact() {
    return (
        <section id="contact" className="py-40 px-8 relative">
            <div className="max-w-6xl mx-auto glass p-10 md:p-20 rounded-[3rem] border border-white/5 relative overflow-hidden bg-black">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <div className="text-slate-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4">Let's Build Something Great</div>
                        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 tracking-tighter text-white">Ready to get <br /><span className="text-slate-600">started?</span></h2>
                        <p className="text-slate-400 mb-12 max-w-md font-light leading-relaxed">Whether you're a founder with an idea, a startup needing tech support, or a business looking to integrate AI, we're here to help.</p>

                        <div className="flex flex-col sm:flex-row gap-6">
                            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/20 transition-all group w-full">
                                <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center font-bold text-sm text-white group-hover:bg-white group-hover:text-black transition-all">PM</div>
                                <div>
                                    <div className="text-white font-bold text-sm">Prithish Misra</div>
                                    <div className="text-slate-500 text-[10px] uppercase tracking-widest mt-0.5 mb-2">Co-Founder</div>
                                    <div className="flex gap-3">
                                        <a href="https://www.linkedin.com/in/prithish-misra-8531a2341/" target="_blank" className="text-slate-400 hover:text-white transition-colors" title="LinkedIn">
                                            <Linkedin className="w-4 h-4" />
                                        </a>
                                        <a href="mailto:prithishmisra23@gmail.com" className="text-slate-400 hover:text-white transition-colors" title="Email">
                                            <Mail className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 hover:border-white/20 transition-all group w-full">
                                <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center font-bold text-sm text-white group-hover:bg-white group-hover:text-black transition-all">RP</div>
                                <div>
                                    <div className="text-white font-bold text-sm">Ramanuj Patro</div>
                                    <div className="text-slate-500 text-[10px] uppercase tracking-widest mt-0.5 mb-2">Co-Founder</div>
                                    <div className="flex gap-3">
                                        <a href="https://www.linkedin.com/in/ramanujpatro/" target="_blank" className="text-slate-400 hover:text-white transition-colors" title="LinkedIn">
                                            <Linkedin className="w-4 h-4" />
                                        </a>
                                        <a href="mailto:ramanujpatro07@gmail.com" className="text-slate-400 hover:text-white transition-colors" title="Email">
                                            <Mail className="w-4 h-4" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="w-full">
                        <form className="flex flex-col gap-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input type="text" placeholder="Name" className="w-full px-6 py-4 bg-black/50 border border-white/10 rounded-xl focus:border-white/30 transition-all outline-none text-white font-light text-sm" />
                                <input type="email" placeholder="Email Address" className="w-full px-6 py-4 bg-black/50 border border-white/10 rounded-xl focus:border-white/30 transition-all outline-none text-white font-light text-sm" />
                            </div>
                            <input type="text" placeholder="Subject / Project Type" className="w-full px-6 py-4 bg-black/50 border border-white/10 rounded-xl focus:border-white/30 transition-all outline-none text-white font-light text-sm" />
                            <textarea placeholder="Tell us about your project" className="w-full h-32 px-6 py-4 bg-black/50 border border-white/10 rounded-xl focus:border-white/30 transition-all outline-none resize-none text-white font-light text-sm" />
                            <button className="w-full py-5 mt-2 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:scale-[1.02] transition-all shadow-xl">Contact Us Today</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export function Footer() {
    return (
        <footer className="py-20 px-12 text-slate-600 text-xs tracking-widest uppercase bg-black">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/5 border border-white/10 rounded flex items-center justify-center text-white font-bold">TT</div>
                    <span className="font-display font-bold text-white text-lg tracking-tight">TechTonics.</span>
                </div>
                <div className="flex gap-12 font-bold flex-wrap justify-center">
                    <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
                <div className="font-medium text-[10px]">© 2026 TechTonics Studio. Built by founders.</div>
            </div>
        </footer>
    );
}

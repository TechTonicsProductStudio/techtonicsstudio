"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { use } from "react";

// In a real application, this would come from a Supabase database.
const projectsDatabase: Record<string, any> = {
    "rydin": {
        name: "Rydin",
        tagline: "Campus Cab Pooling App",
        client: "B2C Market",
        timeline: "8 Weeks",
        type: "Mobile App & Infrastructure",
        longDesc: "Rydin revolutionized university mobility by implementing a highly scalable peer-to-peer transit network. Built entirely under a rigorous micro-sprint methodology, the project successfully deployed custom smart matching algorithms handling complex array aggregations based on precise route alignments and timeframes.",
        techStack: ["React Native", "Node.js Edge", "Supabase", "Redis Geolocation"],
        architecture: "Real-time socket pooling and edge-function latency handling to match massive spikes of concurrent requests when classes ended. Deep integration with Maps APIs ensures spatial alignment within a 5-minute departure window.",
        impact: "Scaled organically to over 1,200+ active users processing daily requests without latency. Slashed personal travel costs by 3x on average.",
        link: "https://rydin.vercel.app"
    },
    "synapse": {
        name: "Synapse",
        tagline: "AI Code Refactoring Engine",
        client: "Developer Tools",
        timeline: "4 Weeks",
        type: "VS Code Extension & LLM Orchestration",
        longDesc: "Synapse is a production-grade VS Code extension that leverages foundational Large Language Models (LLMs) to serve as a comprehensive code quality gatekeeper. Moving far beyond generic 'chat' capabilities, Synapse deeply parses the user codebase environment and identifies complex structural design flaws.",
        techStack: ["TypeScript Ext API", "OpenRouter/Gemini", "Node.js AST Parser", "React Panel"],
        architecture: "Performs deep Abstract Syntax Tree (AST) scanning. The orchestration backend feeds massive context windows into the LLM logic layer without exploding token costs by using an intelligent chunking system.",
        impact: "Deployed live on the marketplace. Identified over 40 distinct architectural smells, vulnerabilities, and inefficiencies across multiple test repos with sub-4-second response times.",
        link: "https://synapserefactor.vercel.app"
    },
    "quizito": {
        name: "Quizito",
        tagline: "AI-Powered Multiplayer Learning",
        client: "EdTech Sector",
        timeline: "5 Weeks",
        type: "Web Socket Multiplayer App",
        longDesc: "Quizito provides an instantaneously generated, multiplayer competitive learning arena. Users skip the manual data-entry phase entirely; they upload static material (PDFs/Text) and an intelligent pipeline parses, vectorizes, and outputs perfectly balanced quiz modules.",
        techStack: ["React 19", "WebSockets (Socket.io)", "Document AI", "Tailwind CSS"],
        architecture: "A lightning-fast, statefully connected platform. The architecture supports hundreds of concurrent connected players with ultra-low latency streaming, making it robust against connection drops and synchronization lag.",
        impact: "Fluidly localized into 12 Indian languages on the fly. Created an average user session length of 25+ minutes, beating regional EdTech benchmarks.",
        link: "https://quizito-frontend.onrender.com"
    },
    "saarthi-ai": {
        name: "Saarthi AI",
        tagline: "Government Scheme Recommender",
        client: "Civic Tech MVP",
        timeline: "3 Weeks",
        type: "Semantic AI Platform",
        longDesc: "Targeting the massive inefficiency in bureaucratic scheme distribution, Saarthi AI is an advanced algorithmic bridge designed for the everyday citizen. It takes vast, complexly worded civic datasets and translates them into actionable insights based on dynamic user profiling.",
        techStack: ["Next.js App Router", "Vercel AI SDK", "Supabase PostGIS", "Prisma"],
        architecture: "Built around a vector embeddings database. Uses semantic matching queries to link user demographic metadata against heavily unstructured government APIs.",
        impact: "Cut average human research time from days to under 30 seconds. Designed specifically for low-end mobile hardware accessibility and localized in 12 regional dialects.",
        link: "https://ainternnn.netlify.app"
    },
    "finsage-ai": {
        name: "FinSage AI",
        tagline: "Intelligent Financial Dashboard",
        client: "FinTech Sector",
        timeline: "6 Weeks",
        type: "SaaS Dashboard Platform",
        longDesc: "FinSage isn't just a static charting tool. It is an AI-driven personal finance operating system that autonomously processes, tracks, and categorizes capital flow. The dashboard builds dynamic goal-setting perimeters powered by predictive modeling.",
        techStack: ["React Presentation", "Supabase Edge Infra", "Recharts", "OpenAI Logic"],
        architecture: "The entire ecosystem is deployed on highly secure infrastructure to ensure data privacy. Complex time-series financial aggregates are cached in Redis to guarantee instantaneous page loads on the primary React layers.",
        impact: "Achieved seamless predictive expense modelling. Handled rapid API rate limit testing flawlessly under load.",
        link: "https://finsage-aipowered.vercel.app"
    },
    "shri-ram-journey": {
        name: "Shri Ram Journey",
        tagline: "Digital Ramayana Pilgrimage",
        client: "Tourism & Heritage",
        timeline: "10 Weeks",
        type: "WebGL Immersive Twin & Maps",
        longDesc: "A massive, sweeping digital twin platform mapping over 45 sacred historical sites. The project moves beyond a standard web application into the experiential realm with bespoke WebGL acceleration and Augmented Reality integration.",
        techStack: ["React Three Fiber", "WebGL / GSAP", "Mapbox APIs", "AI Itinerary Planner"],
        architecture: "Intensively optimized Three.js canvas systems. Models are decimated and lazy-loaded to ensure that rich, 3D artifacts can be spun and examined smoothly directly within a standard mobile browser.",
        impact: "Award-winning caliber visual engineering. Deployed an intelligent multivariable itinerary engine handling 500+ complex logistical combinations flawlessly.",
        link: "https://shriramjourney.com/"
    }
}

export default function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
    // Resolve the promise via React.use
    const { slug } = use(params);
    const proj = projectsDatabase[slug];

    if (!proj) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-20">
                <div className="text-center">
                    <h1 className="text-4xl font-display font-bold text-white mb-4">Case Study Not Found</h1>
                    <Link href="/work" className="text-slate-400 hover:text-white underline pb-2">Return to Portfolio</Link>
                </div>
            </div>
        )
    }

    return (
        <div className="pt-40 pb-32 px-6 md:px-12 min-h-screen relative">
            <div className="max-w-5xl mx-auto">
                <Link href="/work" className="flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-16 text-xs font-bold uppercase tracking-widest w-max">
                    <ArrowLeft className="w-4 h-4" /> Back to Portfolio
                </Link>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-end mb-16 pb-16 border-b border-white/10">
                        <div>
                            <div className="text-blue-500 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 w-max">{proj.tagline}</div>
                            <h1 className="font-display text-5xl md:text-8xl font-black tracking-tighter text-white capitalize leading-[0.9]">{proj.name}.</h1>
                        </div>
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest text-xs hover:scale-105 transition-transform">
                            View Live <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                    <div className="md:col-span-2 space-y-16">
                        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                            <h2 className="text-2xl font-bold text-white mb-6">The Initiative</h2>
                            <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-light">{proj.longDesc}</p>
                        </motion.section>

                        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                            <h2 className="text-2xl font-bold text-white mb-6">Infrastructure & Architecture</h2>
                            <p className="text-slate-400 text-lg md:text-xl leading-relaxed font-light mb-8">{proj.architecture}</p>

                            <h3 className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-4">Core Tech Stack</h3>
                            <div className="flex flex-wrap gap-3">
                                {proj.techStack.map((tech: string, i: number) => (
                                    <div key={i} className="px-4 py-2 border border-white/10 bg-white/5 rounded text-white text-xs font-bold tracking-wide uppercase">{tech}</div>
                                ))}
                            </div>
                        </motion.section>

                        <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/20 p-10 md:p-14 rounded-3xl">
                            <h2 className="text-2xl font-bold text-white mb-6">Execution Impact</h2>
                            <p className="text-blue-200 text-lg md:text-xl leading-relaxed font-light italic">"{proj.impact}"</p>
                        </motion.section>
                    </div>

                    <div className="space-y-12 block">
                        <div className="p-8 border border-white/10 bg-[#050505] rounded-3xl">
                            <h3 className="text-white font-bold mb-8 uppercase tracking-widest text-[11px]">Dispatch Intel</h3>
                            <div className="space-y-6">
                                <div>
                                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Industry</div>
                                    <div className="text-white text-sm">{proj.client}</div>
                                </div>
                                <div className="border-t border-white/10 pt-6">
                                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Timeline</div>
                                    <div className="text-white text-sm">{proj.timeline}</div>
                                </div>
                                <div className="border-t border-white/10 pt-6">
                                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mb-1">Project Type</div>
                                    <div className="text-white text-sm">{proj.type}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

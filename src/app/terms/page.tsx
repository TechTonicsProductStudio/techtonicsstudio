"use client";

import { motion } from "framer-motion";

export default function TermsPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto text-slate-400">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="text-slate-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 w-max">Legal Documentation</div>
                    <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">Terms of Service.</h1>
                    <p className="text-xl max-w-2xl leading-relaxed">
                        Last updated: March 10, 2026. Please read these terms and conditions carefully before using Our Service or hiring TechTonics.
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-8 text-lg font-light leading-relaxed">
                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">1. General Overview</h2>
                        <p>These Terms of Service ("Terms") govern your access to and use of TechTonics Studio's ("Company", "we", "us", or "our") website and product engineering services. By accessing our services, you agree to be bound by these Terms.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">2. Intellectual Property (IP) Transfer</h2>
                        <p>TechTonics operates as an execution agency. Upon full payment of the project statement of work, all Intellectual Property rights, including source code, design assets (Figma), database structures, and environment variables are permanently transferred to the Client. TechTonics retains no rights to the codebase built on behalf of the client unless explicitly structured as an equity-for-services agreement.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">3. Deliverables and Revisions</h2>
                        <p>TechTonics guarantees the delivery of software products defined exclusively in the approved project scope roadmap. Any out-of-scope feature requests, severe architectural pivots, or new product modules requested outside the scope timeline will be subject to a secondary billing sprint. Revisions during the UI/UX stage are limited as strictly defined by your contract.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">4. Warranties and Bugs</h2>
                        <p>We provide a 30-day "code stabilization" warranty after the official handover of the Minimum Viable Product (MVP). During this time, TechTonics will resolve any critical server crashes, authentication failures, or routing bugs explicitly arising from its own code at no additional charge. This warranty is instantly void if the client modifies the pushed commits without our supervision during this period.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">5. Governing Law</h2>
                        <p>These Terms shall be governed and construed in accordance with the laws of India, specifically Chennai, TN, without regard to its conflict of law provisions. Disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts of India.</p>
                    </section>
                </motion.div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";

export default function PrivacyPage() {
    return (
        <div className="pt-40 pb-32 px-8 min-h-screen">
            <div className="max-w-4xl mx-auto text-slate-400">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-20">
                    <div className="text-slate-400 font-bold tracking-[0.2em] text-[10px] uppercase mb-4 w-max">Legal Documentation</div>
                    <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white">Privacy Policy.</h1>
                    <p className="text-xl max-w-2xl leading-relaxed">
                        Last updated: March 10, 2026. This Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your information.
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-8 text-lg font-light leading-relaxed">
                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">1. Information Collection</h2>
                        <p>We collect information you provide directly to us when you request a service, contact us, or otherwise communicate with us. The types of information we may collect include your name, email address, company name, phone number, and any other information you choose to provide.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">2. Non-Disclosure and IP Security</h2>
                        <p>We treat all intellectual property (IP), business ideas, schematics, and code generated during the operation of TechTonics Studio with absolute confidentiality. We do not sell hardware telemetry or use your application architecture to train external AI models without explicit opt-in contract clauses.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">3. Data Usage</h2>
                        <p>We strictly use the data collected to provide our engineering services, reply to your contact inquiries, and occasionally send studio news. By retaining TechTonics to build your MVP, you consent to our team utilizing third-party secure infrastructure (such as AWS, Vercel, and Supabase) to host your project environments.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">4. Cookies and Tracking</h2>
                        <p>TechTonics uses essential cookies to ensure the basic functionality of the website and to improve your online experience. We do not use intrusive third-party ad retargeting mechanisms on our client documentation domains.</p>
                    </section>

                    <section>
                        <h2 className="text-white font-bold text-2xl mb-4">5. Contact Us</h2>
                        <p>If you have any questions about this Privacy Policy, You can contact us at: <a href="mailto:ramanujpatro07@gmail.com" className="text-blue-400 hover:underline">ramanujpatro07@gmail.com</a>.</p>
                    </section>
                </motion.div>
            </div>
        </div>
    );
}

"use client";

import { motion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* The page itself sliding up and fading in */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98, filter: "blur(10px)", y: 20 }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)", y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
                {children}
            </motion.div>

            {/* A premium black wipe effect that slides off screen when a new page loads */}
            <motion.div
                initial={{ y: "0%" }}
                animate={{ y: "-100%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="fixed inset-0 z-[100] bg-black pointer-events-none origin-top flex items-center justify-center"
            >
                <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="w-16 h-[1px] bg-slate-600"
                />
            </motion.div>
        </>
    );
}

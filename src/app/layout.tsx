import type { Metadata } from "next";
import "./globals.css";
import { Navbar, Footer } from "@/components/Navigation";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
    title: "TechTonics | Building MVPs & AI Tools for Startups",
    description: "Startup product studio specializing in Web Applications, AI Automation, SaaS, and MVP Development.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased bg-black text-white relative">
                <SmoothScroll>
                    {/* Global Cinematic 3D Background */}
                    <BackgroundCanvas />

                    <div className="relative z-10 flex flex-col min-h-screen">
                        <Navbar />
                        <main className="flex-grow">
                            {children}
                        </main>
                        <Footer />
                    </div>
                </SmoothScroll>
            </body>
        </html>
    );
}

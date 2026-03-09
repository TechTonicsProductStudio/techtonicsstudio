import { WhoWeAre, Philosophy, TechStack } from "@/components/Sections";

export default function StudioPage() {
    return (
        <div className="pt-24 bg-gradient-to-b from-transparent via-black to-black min-h-screen">
            <WhoWeAre />
            <Philosophy />
            <TechStack />
        </div>
    );
}

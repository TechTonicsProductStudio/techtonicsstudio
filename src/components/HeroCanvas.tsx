"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, ChromaticAberration } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Particles({ count = 1000 }) {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 20;
            p[i * 3 + 1] = (Math.random() - 0.5) * 20;
            p[i * 3 + 2] = (Math.random() - 0.5) * 20;
        }
        return p;
    }, [count]);

    const pointsRef = useRef<THREE.Points>(null!);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        pointsRef.current.rotation.y = time * 0.05;
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={points}
                    itemSize={3}
                    args={[points, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.015}
                color="#3B82F6"
                transparent
                opacity={0.3}
                sizeAttenuation
            />
        </points>
    );
}

function Scene() {
    const meshRef = useRef<THREE.Group>(null!);
    const { mouse, camera } = useThree();

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "body",
                start: "top top",
                end: "bottom bottom",
                scrub: 1.2,
            }
        });

        // Massive deep scroll animation: scaling up tremendously and plunging past the camera
        tl.to(meshRef.current.position, { y: -2, z: 25, ease: "power1.inOut" })
            .to(meshRef.current.rotation, { x: Math.PI * 6, y: Math.PI * 6, z: Math.PI * 4, ease: "none" }, 0)
            .to(meshRef.current.scale, { x: 8, y: 8, z: 8, ease: "power2.inOut" }, 0)
            .to(camera.position, { z: -8, ease: "power1.inOut" }, 0);

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, [camera]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // General group parallax from mouse
        meshRef.current.rotation.x += (mouse.y * 0.15 - meshRef.current.rotation.x) * 0.05;
        meshRef.current.rotation.y += (mouse.x * 0.15 - meshRef.current.rotation.y) * 0.05;

        // Infinite, repetitive counter-rotation of every nested layer for a complex mechanical feel
        meshRef.current.children.forEach((child, index) => {
            const direction = index % 2 === 0 ? 1 : -1;
            child.rotation.x += 0.003 * direction * (index + 1);
            child.rotation.y += 0.005 * direction * (index + 1);
            child.rotation.z += 0.002 * direction * (index + 1);
        });
    });

    return (
        <>
            <color attach="background" args={["#000000"]} />
            <fog attach="fog" args={["#000000", 2, 25]} />

            <ambientLight intensity={0.2} />
            <spotLight position={[10, 20, 10]} angle={0.2} penumbra={1} intensity={3} color="#ffffff" castShadow />
            <spotLight position={[-10, -10, 10]} angle={0.3} penumbra={1} intensity={2} color="#3b82f6" />
            <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" />

            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
                <group ref={meshRef}>
                    {/* Layer 1 - Deep Pulsing Core */}
                    <mesh scale={0.5}>
                        <icosahedronGeometry args={[1, 16]} />
                        <MeshDistortMaterial color="#000" speed={5} distort={0.6} emissive="#000" emissiveIntensity={2} wireframe />
                    </mesh>

                    {/* Layer 2 - Thick Dark Matter Knot */}
                    <mesh scale={1.2}>
                        <torusKnotGeometry args={[1.2, 0.35, 128, 32]} />
                        <MeshDistortMaterial color="#030303" speed={2} distort={0.2} emissive="#111" metalness={1} roughness={0.1} />
                    </mesh>

                    {/* Layer 3 - Glowing Inner Wireframe */}
                    <mesh scale={1.8}>
                        <torusKnotGeometry args={[1.4, 0.05, 128, 32]} />
                        <meshStandardMaterial color="#3b82f6" wireframe transparent opacity={0.6} emissive="#3b82f6" emissiveIntensity={1} />
                    </mesh>

                    {/* Layer 4 - Accelerating Orbit Ring */}
                    <mesh scale={2.4}>
                        <torusGeometry args={[1.8, 0.02, 64, 100]} />
                        <meshStandardMaterial color="#ffffff" wireframe transparent opacity={0.4} emissive="#ffffff" emissiveIntensity={1.5} />
                    </mesh>

                    {/* Layer 5 - Dense Outer Icosahedron Shell */}
                    <mesh scale={3.2}>
                        <icosahedronGeometry args={[2, 2]} />
                        <meshStandardMaterial color="#3b82f6" wireframe transparent opacity={0.2} emissive="#3b82f6" emissiveIntensity={0.3} />
                    </mesh>

                    {/* Layer 6 - Massive Expanding Perimeter Cloud */}
                    <mesh scale={4.8}>
                        <torusGeometry args={[2.8, 0.1, 32, 64]} />
                        <meshStandardMaterial color="#0a0a0a" wireframe transparent opacity={0.3} emissive="#111" emissiveIntensity={0.5} />
                    </mesh>
                </group>
            </Float>

            <Particles count={6000} />

            <EffectComposer>
                <Bloom
                    luminanceThreshold={0.2}
                    luminanceSmoothing={0.9}
                    intensity={1.5}
                    mipmapBlur
                />
                <Noise opacity={0.035} blendFunction={BlendFunction.OVERLAY} />
                <ChromaticAberration
                    offset={new THREE.Vector2(0.002, 0.002)}
                    blendFunction={BlendFunction.NORMAL}
                    radialModulation={false}
                    modulationOffset={0}
                />
            </EffectComposer>
        </>
    );
}

export default function HeroCanvas() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none">
            <Canvas
                shadows
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: false, stencil: false, depth: true }}
            >
                <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
                <Scene />
            </Canvas>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black pointer-events-none" />
        </div>
    );
}

"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, MeshTransmissionMaterial, Float, PerspectiveCamera } from "@react-three/drei";
import { EffectComposer, Bloom, Noise, ChromaticAberration } from "@react-three/postprocessing";
import { useAppStore } from "@/store";
import { useRef, useMemo } from "react";
import * as THREE from "three";
import { Vector2 } from "three";

const HeroGeometry = () => {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    const config = {
        meshPhysicalMaterial: false,
        transmissionSampler: false,
        backside: false,
        samples: 10,
        resolution: 2048,
        transmission: 1,
        roughness: 0.0,
        thickness: 3.5,
        ior: 1.5,
        chromaticAberration: 0.06,
        anisotropy: 0.1,
        distortion: 0.0,
        distortionScale: 0.3,
        temporalDistortion: 0.5,
        clearcoat: 1,
        attenuationDistance: 0.5,
        attenuationColor: "#ffffff",
        color: "#e0e5ec",
        bg: "#ffffff",
    }

    return (
        <mesh ref={meshRef} scale={1.2}>
            <torusKnotGeometry args={[1, 0.3, 128, 16]} />
            <MeshTransmissionMaterial
                {...config}
                background={new THREE.Color(config.bg)}
            />
        </mesh>
    );
};

const Scene = () => {
    return (
        <>
            <PerspectiveCamera makeDefault position={[0, 0, 8]} />
            <Environment preset="studio" />
            <directionalLight position={[10, 10, 5]} intensity={2} />
            <Float speed={4} rotationIntensity={1} floatIntensity={2}>
                <HeroGeometry />
            </Float>
            <EffectComposer>
                <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} />
                <ChromaticAberration offset={new Vector2(0.002, 0.002)} />
                <Noise opacity={0.05} />
            </EffectComposer>
        </>
    )
}

export const Background3D = () => {
    return (
        <div className="fixed inset-0 z-[-1] bg-dental-white transition-opacity duration-1000">
            <Canvas gl={{ antialias: false, alpha: true }} dpr={[1, 1.5]}>
                <Scene />
            </Canvas>
        </div>
    )
}

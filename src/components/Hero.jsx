/* eslint-disable no-unused-vars */
import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import * as THREE from "three";

function RotatingCoin({ texture, isUserInteracting }) {
  const coinRef = useRef();
  useFrame(() => {
    if (coinRef.current && !isUserInteracting.current) {
      // Gentle idle rotation
      coinRef.current.rotation.y += 0.01;
      coinRef.current.rotation.x = Math.sin(Date.now() * 0.001) * 0.05;
    }
  });

  return (
    <mesh ref={coinRef} scale={2.8}>
      <cylinderGeometry args={[1, 1, 0.12, 96]} />
      <meshPhysicalMaterial
        map={texture}
        metalness={0.85}
        roughness={0.3}
        clearcoat={0.6}
        clearcoatRoughness={0.15}
        reflectivity={0.9}
        sheen={0.1}
        sheenRoughness={0.25}
        sheenColor={new THREE.Color("#cde5ff")}
        emissive={"#1d4ed8"}
        emissiveIntensity={0.08}
        envMapIntensity={1.2}
      />
    </mesh>
  );
}

function ThreeScene() {
  const texture = useTexture("/assets/evopay_coin.png");
  const isUserInteracting = useRef(false);

  return (
    <>
      {/* Lighting setup */}
      <ambientLight intensity={1.2} color={"#e0f2ff"} />
      <directionalLight position={[4, 8, 5]} intensity={3} color={"#93c5fd"} castShadow />
      <pointLight position={[-5, -3, -4]} intensity={1.8} color={"#60a5fa"} />
      <pointLight position={[0, 2, 4]} intensity={1} color={"#ffffff"} />

      {/* Coin */}
      <RotatingCoin texture={texture} isUserInteracting={isUserInteracting} />

      {/* Interactive orbit control */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableRotate={true}
        autoRotate={false}
        rotateSpeed={0.8}
        onStart={() => (isUserInteracting.current = true)}
        onEnd={() => setTimeout(() => (isUserInteracting.current = false), 1000)}
      />
    </>
  );
}

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const yTranslate = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.6]);

  return (
    <section
      id="hero"
      className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient glow */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25)_0%,_rgba(2,6,23,1)_90%)]"
        style={{ y: yTranslate, opacity }}
      />
      <motion.div
        className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(59,130,246,0.12)_0%,_rgba(147,197,253,0.06)_50%,_rgba(30,58,138,0.1)_100%)] mix-blend-overlay"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* 3D Coin Canvas */}
      <div className="w-full h-96 md:h-[32rem] relative z-10 cursor-grab active:cursor-grabbing">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <ThreeScene />
          </Suspense>
        </Canvas>
      </div>

      {/* Hero Text */}
      <motion.div
        className="absolute bottom-24 text-center max-w-3xl px-6 z-20"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-sky-300 via-blue-400 to-indigo-500 drop-shadow-lg">
          EvoPay
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mt-4 leading-relaxed">
          Reimagining the Digital Tenge — secure, borderless, and rewarding
          payments built on trust, transparency, and technology.
        </p>
        <div className="flex justify-center gap-4 mt-8">
          <a
            href="#product"
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg font-semibold shadow hover:shadow-blue-400/50 transition-transform hover:-translate-y-1"
          >
            Explore Product
          </a>
          <a
            href="#insights"
            className="px-8 py-3 border border-blue-300 text-blue-100 rounded-lg font-medium hover:bg-blue-500/10 transition"
          >
            View Research
          </a>
        </div>
      </motion.div>

      {/* Fade Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 via-transparent to-transparent pointer-events-none z-0" />
    </section>
  );
}

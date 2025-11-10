/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function TechArchitecture() {
  return (
    <section
      id="architecture"
      className="relative py-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.15)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/25 blur-[200px] rounded-full animate-pulse-slow" />

      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-sky-300">Technical Architecture</h2>
          <p className="text-blue-100 mt-4 text-lg max-w-3xl mx-auto leading-relaxed">
            EvoPay’s architecture integrates a robust front-end experience with
            decentralized smart contracts and compliant liquidity management.
            Each layer communicates securely to ensure transparency, speed, and
            interoperability.
          </p>
        </div>

        {/* Architecture image */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-blue-500/20 shadow-lg shadow-blue-800/30 max-w-4xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <img
            src="/assets/architecture_diagram.png"
            alt="EvoPay Architecture Diagram"
            className="rounded-xl w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>

        {/* Architecture explanation grid */}
        <motion.div
          className="mt-12 grid md:grid-cols-2 gap-10 text-blue-100"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Left column — Flow explanation */}
          <div>
            <h3 className="text-sky-300 text-xl font-semibold mb-3">System Flow</h3>
            <ol className="list-decimal ml-5 space-y-2">
              <li>
                <span className="text-sky-400 font-medium">Frontend (React/Tailwind)</span>  
                — Wallet, QR payments, and merchant dashboards built for clarity and speed.
              </li>
              <li>
                <span className="text-sky-400 font-medium">API Gateway (Node/Express)</span>  
                — Manages authentication, routes user actions to the blockchain or Intebix services.
              </li>
              <li>
                <span className="text-sky-400 font-medium">Smart Contracts (Solana)</span>  
                — Handle token issuance (KZTE), reward logic (EvoTogether), and settlement rules (EvoFloat).
              </li>
              <li>
                <span className="text-sky-400 font-medium">Intebix Liquidity Hub</span>  
                — Provides fiat reserves and cross-chain conversion liquidity for EvoBridge and EvoRemit.
              </li>
              <li>
                <span className="text-sky-400 font-medium">Bank Off-Ramps</span>  
                — Enable compliant cashouts into Tenge via KYC-verified bank accounts.
              </li>
            </ol>
          </div>

          {/* Right column — Tech stack */}
          <div>
            <h3 className="text-sky-300 text-xl font-semibold mb-3">Tech Stack Overview</h3>
            <ul className="list-disc ml-5 space-y-2">
              <li>
                <span className="text-sky-400 font-medium">Frontend:</span> React 18, Framer Motion, TailwindCSS.
              </li>
              <li>
                <span className="text-sky-400 font-medium">Blockchain Layer:</span> Solana smart contracts (Rust, Anchor framework).
              </li>
              <li>
                <span className="text-sky-400 font-medium">APIs & Middleware:</span> Node.js / Express gateway with REST + WebSocket.
              </li>
              <li>
                <span className="text-sky-400 font-medium">Storage:</span> IPFS for metadata, PostgreSQL for transactional logs.
              </li>
              <li>
                <span className="text-sky-400 font-medium">Security:</span> KYC/AML validation through Intebix APIs, JWT-based user sessions.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Closing statement */}
        <motion.div
          className="mt-12 text-center text-sky-200 text-lg font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p>
            The EvoPay stack combines modern web performance with blockchain
            trust — an architecture that’s <span className="text-sky-400">fast, auditable, and regulation-ready</span>.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function EvoBridge() {
  return (
    <section
      id="evobridge"
      className="relative py-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0%,_rgba(2,6,23,1)_92%)] pointer-events-none" />
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[750px] h-[750px] bg-indigo-500/25 blur-[200px] rounded-full animate-pulse-slow" />

      {/* Main glass container */}
      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-indigo-400/20 shadow-lg shadow-indigo-900/40 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-indigo-300">
            EvoBridge — Trusted Fiat ↔ KZTE Gateway
          </h2>
          <p className="text-blue-100 mt-4 text-lg max-w-3xl mx-auto leading-relaxed">
            EvoBridge ensures every KZTE in circulation is fully backed by real
            fiat reserves held in regulated partner banks like{" "}
            <span className="text-indigo-400 font-medium">Intebix</span>. It’s
            the backbone of stability, compliance, and liquidity for the
            EvoPay ecosystem.
          </p>
        </div>

        {/* Mockup / Diagram */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-indigo-500/20 shadow-lg shadow-indigo-800/40 max-w-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <img
            src="/assets/evobridge_mockup.png"
            alt="EvoBridge Flow"
            className="rounded-xl w-full h-auto object-contain group-hover:scale-[1.02] transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </motion.div>

        {/* Two-column explanation */}
        <motion.div
          className="mt-10 grid md:grid-cols-2 gap-10 text-blue-100"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* How it works */}
          <div>
            <h3 className="text-indigo-300 text-xl font-semibold mb-3">
              How It Works
            </h3>
            <ol className="list-decimal ml-5 space-y-2">
              <li>
                User requests conversion (KZTE → Tenge or vice versa) via EvoPay.
              </li>
              <li>
                EvoBridge calls Intebix APIs to confirm reserve balance and initiate settlement.
              </li>
              <li>
                KZTE tokens are minted or burned on-chain to reflect real reserve changes.
              </li>
              <li>
                Conversion is completed instantly with confirmation shown in wallet.
              </li>
            </ol>
          </div>

          {/* Why it matters */}
          <div>
            <h3 className="text-indigo-300 text-xl font-semibold mb-3">
              Why It Matters
            </h3>
            <ul className="list-disc ml-5 space-y-2">
              <li>Guarantees transparency and 1:1 backing of every KZTE.</li>
              <li>
                Enables smooth cash-ins and cash-outs for both users and merchants.
              </li>
              <li>
                Builds regulatory trust through compliance with Kazakh and partner banking laws.
              </li>
              <li>
                Lays the foundation for cross-border corridors like EvoRemit.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Closing tagline */}
        <motion.div
          className="mt-12 text-center text-indigo-200 text-lg font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p>
            <span className="text-indigo-400 font-semibold">EvoBridge</span>{" "}
            gives EvoPay its credibility — bridging decentralized efficiency
            with centralized stability.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

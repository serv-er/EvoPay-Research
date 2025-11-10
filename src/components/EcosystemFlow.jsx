/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function EcosystemFlow() {
  return (
    <section
      id="ecosystem"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.25)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-sky-500/20 blur-[140px] rounded-full animate-pulse-slow" />

      {/* Section container */}
      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-sky-300 tracking-tight text-center">
          EvoPay <span className="text-blue-400">Ecosystem</span>
        </h2>
        <p className="text-blue-100 mt-4 text-lg text-center max-w-3xl mx-auto leading-relaxed">
          The EvoPay network connects users, merchants, banks, and liquidity
          providers into a unified stablecoin economy — where every transaction
          reinforces trust, rewards participation, and grows liquidity.
        </p>

        {/* Ecosystem Diagram */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-blue-500/20 shadow-lg shadow-blue-800/30 max-w-4xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-full aspect-[16/9] overflow-hidden">
            <motion.img
              src="/assets/evopay_ecosystem.png"
              alt="EvoPay Ecosystem Diagram"
              className="rounded-xl w-full h-full object-contain scale-95 group-hover:scale-100 transition-transform duration-700 ease-out"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1 }}
            />
            {/* Hover glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </motion.div>

        {/* Info Cards — animated grid */}
        <motion.div
          className="mt-12 grid md:grid-cols-3 gap-6 text-blue-100 text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          <div className="bg-blue-900/30 border border-blue-400/20 p-6 rounded-xl backdrop-blur-md hover:bg-blue-800/40 transition-all duration-500">
            <h3 className="text-sky-300 text-lg font-semibold">Users & Merchants</h3>
            <p className="mt-2 text-blue-200 leading-relaxed">
              Earn rewards and cashback in KZTE for transactions and loyalty
              actions. Instant, secure settlements — no middlemen.
            </p>
          </div>

          <div className="bg-sky-500/10 border border-sky-400/30 p-6 rounded-xl backdrop-blur-md hover:bg-sky-400/20 transition-all duration-500">
            <h3 className="text-sky-300 text-lg font-semibold">Liquidity Pools</h3>
            <p className="mt-2 text-blue-200 leading-relaxed">
              Provide depth for transfers and swaps. Smart incentives keep
              pools active and balance demand dynamically across regions.
            </p>
          </div>

          <div className="bg-blue-900/30 border border-blue-400/20 p-6 rounded-xl backdrop-blur-md hover:bg-blue-800/40 transition-all duration-500">
            <h3 className="text-sky-300 text-lg font-semibold">Bank & Partner Layer</h3>
            <p className="mt-2 text-blue-200 leading-relaxed">
              Integrates compliant fiat ramps and corporate settlements. Bridges
              traditional finance with on-chain transparency.
            </p>
          </div>
        </motion.div>

        {/* Summary footer */}
        <motion.div
          className="mt-10 text-center text-sky-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-sm">
            Every interaction strengthens the EvoPay flywheel — turning payments
            into participation and liquidity into growth.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

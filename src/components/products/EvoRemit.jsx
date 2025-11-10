/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function CrossBorder() {
  return (
    <section
      id="evoremit"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* --- Background Effects --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.3)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute -top-32 -right-40 w-96 h-96 bg-sky-500/30 blur-[120px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-700/40 blur-[100px] rounded-full animate-pulse-slow" />

      {/* --- Main Container --- */}
      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Title + intro */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-sky-300 tracking-tight">
            Cross-Border Remittance — <span className="text-blue-400">EvoRemit</span>
          </h2>
          <p className="text-blue-100 mt-3 text-lg max-w-3xl mx-auto leading-relaxed">
            EvoRemit builds real-time <span className="text-sky-400 font-semibold">value highways</span> between Kazakhstan and global partners.  
            It replaces costly intermediaries with transparent, programmable KZTE corridors.
          </p>
        </div>

        {/* --- Animated flow diagram --- */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-blue-500/20 shadow-lg shadow-blue-800/30 max-w-4xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-full aspect-[16/9] overflow-hidden">
            <img
              src="/assets/remittance_flow.png"
              alt="EvoRemit Flow"
              className="rounded-xl w-full h-full object-contain scale-95 group-hover:scale-100 transition-transform duration-700 ease-out"
            />

            {/* Glowing animated KZTE transfer arrow */}
            <motion.div
              className="absolute top-1/2 left-[15%] h-[2px] w-[70%] bg-gradient-to-r from-sky-400 via-blue-400 to-transparent opacity-70"
              animate={{ x: [0, 10, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/2 right-[15%] h-[2px] w-[70%] bg-gradient-to-l from-sky-400 via-blue-400 to-transparent opacity-70"
              animate={{ x: [0, -10, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* --- Fee Comparison --- */}
        <motion.div
          className="mt-10 grid md:grid-cols-2 gap-6 text-blue-100 text-base"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <div className="bg-blue-900/30 border border-blue-400/20 p-6 rounded-xl backdrop-blur-md">
            <h3 className="text-sky-300 text-lg font-semibold">Legacy Systems</h3>
            <ul className="mt-2 list-disc ml-4 space-y-1 text-blue-200">
              <li>Average fees: 6–7%</li>
              <li>Settlement time: 2–5 days</li>
              <li>Opaque intermediaries</li>
              <li>Limited access for freelancers & SMBs</li>
            </ul>
          </div>

          <div className="bg-sky-500/10 border border-sky-400/30 p-6 rounded-xl backdrop-blur-md">
            <h3 className="text-sky-300 text-lg font-semibold">With EvoRemit</h3>
            <ul className="mt-2 list-disc ml-4 space-y-1 text-blue-200">
              <li>Fees: ~1.5%</li>
              <li>Settlement: Under 5 seconds</li>
              <li>Transparent on-chain routing</li>
              <li>Cross-border liquidity through KZTE pools</li>
            </ul>
          </div>
        </motion.div>

        {/* --- Corridor spotlight --- */}
        <motion.div
          className="mt-12 grid md:grid-cols-3 gap-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          {[
            {
              country: "🇰🇿 Kazakhstan",
              focus: "Home Base",
              desc: "Primary issuance and reserve operations with Intebix. Local onboarding hub.",
            },
            {
              country: "🇮🇳 India",
              focus: "Freelance Payments",
              desc: "Direct payout corridor for cross-border service workers and startups.",
            },
            {
              country: "🇺🇿 Uzbekistan",
              focus: "Remittance Expansion",
              desc: "Regional growth partner for KZTE liquidity and retail settlement.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-xl bg-blue-900/30 border border-blue-400/20 shadow-md shadow-blue-800/30 backdrop-blur-md hover:bg-blue-800/40 transition-all"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h4 className="text-xl font-semibold text-sky-300">
                {item.country} <span className="block text-sm text-blue-200">{item.focus}</span>
              </h4>
              <p className="mt-2 text-sm text-blue-100">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Closing Line --- */}
        <motion.div
          className="mt-14 text-center text-sky-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p className="text-base font-medium leading-relaxed">
            <span className="text-sky-400 font-semibold">EvoRemit</span> is not just remittance — 
            it’s the foundation for <span className="text-sky-300 font-semibold">an interoperable Central Asian payment layer</span> 
            that empowers freelancers, traders, and digital-first citizens.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

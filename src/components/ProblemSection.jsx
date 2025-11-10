/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background gradient + glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.25)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute bottom-10 right-20 w-[500px] h-[500px] bg-blue-700/30 blur-[140px] rounded-full animate-pulse-slow" />

      {/* Section Content */}
      <div className="max-w-6xl w-full relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* Left: Text content */}
        <motion.div
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-sky-300 tracking-tight">
            Problem — <span className="text-blue-400">Payment Friction in Kazakhstan</span>
          </h2>
          <p className="text-blue-100 mt-4 text-lg leading-relaxed max-w-md">
            Despite strong QR and mobile adoption, businesses and users face
            systemic barriers preventing true digital liquidity.
          </p>

          {/* Pain points list */}
          <ul className="mt-8 space-y-4 text-blue-100 text-base leading-relaxed">
            <motion.li
              className="bg-blue-900/30 border border-blue-400/20 rounded-lg p-4 hover:bg-blue-800/40 transition-all"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              💸 Fragmented loyalty systems & reward fatigue among merchants.
            </motion.li>

            <motion.li
              className="bg-blue-900/30 border border-blue-400/20 rounded-lg p-4 hover:bg-blue-800/40 transition-all"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              viewport={{ once: true }}
            >
              ⏱ Slow settlement & cash flow gaps for small and mid-sized businesses.
            </motion.li>

            <motion.li
              className="bg-blue-900/30 border border-blue-400/20 rounded-lg p-4 hover:bg-blue-800/40 transition-all"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              🌍 Expensive, opaque cross-border payments with poor liquidity access.
            </motion.li>

            <motion.li
              className="bg-blue-900/30 border border-blue-400/20 rounded-lg p-4 hover:bg-blue-800/40 transition-all"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.75, duration: 0.6 }}
              viewport={{ once: true }}
            >
              🧠 Users lack a simple, instant, and rewarding experience that builds trust.
            </motion.li>
          </ul>
        </motion.div>

        {/* Right: Snapshot / Infographic */}
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glass snapshot card */}
          <div className="rounded-2xl p-8 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative overflow-hidden">
            {/* subtle motion glow sweep */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-700" />
            <h3 className="text-sky-300 text-xl font-semibold mb-3">
              Snapshot — Market Reality
            </h3>
            <p className="text-blue-100 text-base leading-relaxed">
              Kazakhstan has a <span className="text-sky-400 font-semibold">high UPI-style QR adoption</span> rate
              but low trust and liquidity for blockchain-based payments.  
              This gap prevents KZTE from scaling into daily consumer and B2B use.
            </p>

            {/* small visual divider */}
            <div className="my-6 w-full h-[1px] bg-gradient-to-r from-sky-400/30 via-blue-500/10 to-transparent" />

            {/* Data highlights */}
            <div className="grid grid-cols-2 gap-6 text-center text-sky-200">
              <div>
                <h4 className="text-3xl font-bold text-sky-300">75%</h4>
                <p className="text-sm text-blue-200">Merchants use QR but not stablecoins</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-sky-300">6–7%</h4>
                <p className="text-sm text-blue-200">Avg. fee for cross-border remittance</p>
              </div>
            </div>

            <div className="mt-6 text-sky-200 text-sm">
              EvoPay bridges this trust and liquidity gap — turning payment friction
              into rewarding velocity.
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

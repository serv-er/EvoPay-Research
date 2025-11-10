/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function MerchantDashboard() {
  return (
    <section
      id="evofloat"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* --- Background glow --- */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(30,64,175,0.4)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-sky-600/30 blur-[120px] rounded-full animate-pulse-slow" />

      {/* --- Main Card --- */}
      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-sky-300 tracking-tight">
          Merchant Tools — <span className="text-blue-400">EvoFloat</span>
        </h2>
        <p className="text-blue-100 mt-3 text-lg max-w-3xl">
          EvoFloat empowers merchants with embedded liquidity — automatic,
          on-chain working capital that grows with every transaction.
          Advances auto-repay from future sales, making credit invisible yet
          always available.
        </p>

        {/* --- Animated liquidity pulse behind mockup --- */}
        <motion.div
          className="absolute left-1/2 top-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-blue-500/10 blur-[180px] rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* --- Dashboard mockup --- */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-blue-500/20 shadow-lg shadow-blue-800/30 max-w-4xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="relative w-full aspect-[16/9] overflow-hidden">
            <img
              src="/assets/merchant_dashboard.png"
              alt="EvoPay Merchant Dashboard"
              className="rounded-xl w-full h-full object-contain scale-95 group-hover:scale-100 transition-transform duration-700 ease-out"
            />
            {/* light shimmer overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </motion.div>

        {/* --- Metrics Panel --- */}
        <motion.div
          className="mt-10 grid md:grid-cols-3 gap-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {[
            { label: "Avg. Advance Time", value: "< 10 sec" },
            { label: "Default Risk", value: "0.6% (AI-backed)" },
            { label: "Liquidity Vault APY", value: "4.2%+" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="p-6 rounded-xl bg-blue-900/30 border border-blue-400/20 shadow-md shadow-blue-800/30 backdrop-blur-md hover:bg-blue-800/40 transition-all"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <h4 className="text-2xl font-semibold text-sky-300">
                {stat.value}
              </h4>
              <p className="text-sm text-blue-200 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Info section --- */}
        <motion.div
          className="mt-10 text-blue-100 text-base leading-relaxed"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
        >
          <p>
            <span className="text-sky-400 font-semibold">EvoFloat</span> links
            merchant creditworthiness directly to sales history on-chain.
            This trust graph unlocks real-time financing for small businesses,
            without paperwork, collateral, or waiting periods.
          </p>
        </motion.div>

        {/* --- Closing line --- */}
        <motion.div
          className="mt-10 text-center text-sky-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          <p className="text-sm">
            Every merchant advance creates a circular credit loop — fueling
            liquidity back into the <span className="text-sky-400">EvoPay</span>{" "}
            economy. The more merchants grow, the stronger the network becomes.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

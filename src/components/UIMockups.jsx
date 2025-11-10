/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function UIMockups() {
  return (
    <section
      id="demo"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* Gradient-glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-sky-500/20 blur-[140px] rounded-full animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-700/30 blur-[150px] rounded-full animate-pulse-slow" />

      {/* Section Header */}
      <motion.div
        className="relative z-10 text-center mb-12"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-sky-300 tracking-tight">
          EvoPay Interface — <span className="text-blue-400">Live Demo Screens</span>
        </h2>
        <p className="text-blue-100 mt-4 text-lg max-w-3xl mx-auto">
          Seamless and rewarding by design — users and merchants interact through
          sleek, responsive dashboards that make blockchain payments feel natural.
        </p>
      </motion.div>

      {/* UI Showcase Grid */}
      <motion.div
        className="relative z-10 grid md:grid-cols-2 gap-10 max-w-6xl w-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Left: User Wallet + Scan flow */}
        <motion.div
          className="relative bg-white/5 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-6 shadow-lg shadow-blue-900/30 overflow-hidden"
          whileHover={{ scale: 1.04, rotateY: 2 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          {/* subtle rotating light sweep */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="flex flex-col gap-6 items-center justify-center">
            <img
              src="/assets/ui_screens.png"
              alt="User Wallet & Scan Flow"
              className="rounded-xl w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            />
            <p className="text-blue-100 text-center text-sm mt-2">
              User Wallet & Scan flow — instant payments, QR scan, and reward trigger.
            </p>
          </div>
        </motion.div>

        {/* Right: Merchant Dashboard */}
        <motion.div
          className="relative bg-white/5 backdrop-blur-xl border border-blue-400/20 rounded-2xl p-6 shadow-lg shadow-blue-900/30 overflow-hidden"
          whileHover={{ scale: 1.04, rotateY: -2 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="flex flex-col gap-6 items-center justify-center">
            <img
              src="/assets/merchant_dashboard.png"
              alt="Merchant Dashboard"
              className="rounded-xl w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(59,130,246,0.4)]"
            />
            <p className="text-blue-100 text-center text-sm mt-2">
              Merchant Dashboard — real-time revenue, EvoFloat access, and loyalty rewards.
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating glow line between screens */}
      <motion.div
        className="absolute top-1/2 left-1/2 w-[2px] h-[60%] bg-gradient-to-b from-sky-400/40 via-transparent to-blue-700/10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.2 }}
      />

      {/* Subtext */}
      <motion.div
        className="relative z-10 mt-16 text-center text-sky-200"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        <p className="text-sm">
          Designed for humans, powered by blockchain — EvoPay’s interface unites
          usability with decentralization.
        </p>
      </motion.div>
    </section>
  );
}

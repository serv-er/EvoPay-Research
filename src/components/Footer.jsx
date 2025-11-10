/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative mt-24 py-12 overflow-hidden border-t border-blue-400/10">
      {/* Background gradient pulse */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/20 blur-[160px] rounded-full animate-pulse-slow" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto text-center text-blue-100"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Decorative gradient divider */}
        <div className="h-[1px] w-1/2 mx-auto mb-8 bg-gradient-to-r from-transparent via-sky-400/40 to-transparent" />

        {/* Brand + tagline */}
        <h3 className="text-2xl font-bold text-sky-300 tracking-wide">
          EvoPay
        </h3>
        <p className="mt-2 text-blue-200/80 text-sm max-w-lg mx-auto leading-relaxed">
          Reimagining how Kazakhstan moves value — borderless, reward-powered, and trust-anchored through KZTE.
        </p>

        {/* Contact + copyright */}
        <div className="mt-6 text-blue-200/60 text-xs">
          <p>Contact: <a href="mailto:your-email@example.com" className="text-sky-400 hover:underline">sarveshbaranwal980@gmail.com</a></p>
          <p className="mt-2">
            © {new Date().getFullYear()} <span className="text-sky-300">EvoPay</span> — KZTE adoption research demo.
          </p>
        </div>

        {/* Subtle final shimmer line */}
        <motion.div
          className="mt-8 h-[1px] w-1/3 mx-auto bg-gradient-to-r from-transparent via-sky-400/30 to-transparent"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>
    </footer>
  );
}

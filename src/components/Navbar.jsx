/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#020617]/60 border-b border-blue-400/10 shadow-sm shadow-blue-900/20">
      <div className="flex items-center justify-between max-w-6xl mx-auto px-6 py-4">
        {/* --- Logo Section --- */}
        <motion.div
          className="flex items-center gap-3 cursor-pointer select-none"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-indigo-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-sky-500/30">
            ₸
          </div>
          <h1 className="text-xl font-semibold bg-clip-text text-transparent bg-gradient-to-r from-sky-300 to-blue-500 tracking-wide">
            EvoPay
          </h1>
        </motion.div>

        {/* --- Navigation Links --- */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-blue-100/80">
          {[
            { id: "problem", label: "Problem" },
            { id: "insights", label: "Research" },
            { id: "product", label: "Product" },
            { id: "demo", label: "Demo" },
            { id: "roadmap", label: "Roadmap" },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="relative group transition-colors duration-300 hover:text-sky-300"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[1.5px] bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* --- CTA Button (Optional) --- */}
        <motion.a
          href="#product"
          className="hidden md:inline-flex px-5 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-700/30 hover:shadow-blue-500/40 hover:-translate-y-[1px] transition-all"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Explore
        </motion.a>
      </div>
    </header>
  );
}

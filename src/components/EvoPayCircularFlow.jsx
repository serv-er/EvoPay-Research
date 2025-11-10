/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

/**
 * EvoPayCircularFlow.jsx
 * Visualizes EvoPay's ecosystem in a circular animated flow:
 * Users ↔ Merchants ↔ EvoFloat ↔ Intebix Reserve ↔ Users
 */

const nodes = [
  { id: "users", label: "Users", color: "from-sky-400 to-blue-600" },
  { id: "merchants", label: "Merchants", color: "from-indigo-400 to-blue-700" },
  { id: "evfloat", label: "EvoFloat", color: "from-cyan-400 to-sky-700" },
  { id: "intebix", label: "Intebix Reserve", color: "from-blue-400 to-indigo-700" },
];

export default function EvoPayCircularFlow() {
  return (
    <section
      id="ecosystem-flow"
      className="relative p-32 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(14,165,233,0.15)_0%,_rgba(2,6,23,1)_100%)]" />

      <motion.div
        className="relative w-[600px] h-[600px] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Center Glow Core */}
        <div className="absolute w-28 h-28 bg-gradient-to-br from-sky-500 to-blue-700 rounded-full blur-3xl opacity-60 animate-pulse-slow" />
        <motion.div
          className="absolute w-32 h-32 flex items-center justify-center rounded-full bg-white/10 border border-sky-400/30 backdrop-blur-lg shadow-inner shadow-sky-700/40 z-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          <span className="text-sky-200 font-semibold text-lg tracking-wide">
            KZTE Network
          </span>
        </motion.div>

        {/* Circular Orbit Lines */}
        <svg
          className="absolute w-[540px] h-[540px]"
          viewBox="0 0 600 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <motion.circle
            cx="300"
            cy="300"
            r="250"
            stroke="url(#grad1)"
            strokeWidth="1.2"
            strokeOpacity="0.4"
            strokeDasharray="5 15"
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          />
          <defs>
            <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </svg>

        {/* Orbiting Nodes */}
        {nodes.map((node, i) => {
          const angle = (i / nodes.length) * 2 * Math.PI;
          const x = 250 * Math.cos(angle);
          const y = 250 * Math.sin(angle);
          return (
            <motion.div
              key={node.id}
              className={`absolute w-32 h-32 flex flex-col items-center justify-center text-center rounded-full bg-gradient-to-br ${node.color} shadow-lg shadow-blue-800/50 border border-white/10 text-white font-semibold`}
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              whileHover={{ scale: 1.1, y: -10 }}
              transition={{ type: "spring", stiffness: 150 }}
            >
              {node.label}
            </motion.div>
          );
        })}

        {/* Animated Dots / Flow Indicators */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-sky-400 rounded-full"
            style={{
              top: "50%",
              left: "50%",
              transformOrigin: "0 -250px",
            }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 15 + i,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Description below */}
      <motion.div
        className="text-center max-w-3xl mt-10 px-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h3 className="text-3xl font-bold text-sky-300 mb-3">
          The EvoPay Value Loop
        </h3>
        <p className="text-blue-100 leading-relaxed text-lg">
          Value flows continuously across <span className="text-sky-400">Users</span>,
          <span className="text-sky-400"> Merchants</span>,
          <span className="text-sky-400"> EvoFloat</span>, and
          <span className="text-sky-400"> Intebix</span> — creating a
          self-sustaining, reward-driven payment ecosystem built on
          <span className="text-sky-400"> KZTE</span>.
        </p>
      </motion.div>
    </section>
  );
}

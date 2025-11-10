/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function Roadmap() {
  const milestones = [
    {
      title: "Pilot (0–3 months)",
      desc: "Onboard 50 merchants and 5,000 users. Launch reward pool and EvoTogether incentives to prove traction and transaction velocity.",
      color: "from-sky-500 to-indigo-600",
      metrics: ["50 merchants", "5k+ users", "Reward pool live"],
    },
    {
      title: "Scale (3–9 months)",
      desc: "Expand to 5,000+ merchants and open cross-border corridors (KZ ↔ IN, KZ ↔ UAE). Deploy EvoRemit and float engine with Intebix liquidity backing.",
      color: "from-indigo-500 to-violet-600",
      metrics: ["5k+ merchants", "Cross-border corridor open", "EvoRemit pilot"],
    },
    {
      title: "Institutionalize (9–18 months)",
      desc: "Integrate with banks, fintechs, and government platforms. Enable staking, yield vaults, and compliance dashboards — evolving KZTE into a DeFi-ready asset.",
      color: "from-violet-500 to-purple-600",
      metrics: ["Bank integrations", "Gov partnerships", "Staking + rewards"],
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative py-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(56,189,248,0.18)_0%,_rgba(2,6,23,1)_92%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-sky-500/20 blur-[180px] rounded-full animate-pulse-slow" />

      {/* Container */}
      <motion.div
        className="max-w-5xl w-full relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold text-center text-sky-300 mb-12">
          Roadmap & Impact
        </h2>

        {/* Timeline spine */}
        <div className="relative border-l-2 border-sky-500/30 pl-8 space-y-16">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              className="relative"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Glowing node */}
              <div
                className={`absolute -left-[15px] top-1 w-5 h-5 rounded-full bg-gradient-to-r ${m.color} shadow-lg shadow-sky-400/50 animate-pulse`}
              ></div>

              {/* Card */}
              <div className="ml-8 bg-white/5 backdrop-blur-lg rounded-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 p-6 hover:bg-white/10 transition">
                <h3 className="text-sky-300 text-xl font-semibold mb-2">
                  {m.title}
                </h3>
                <p className="text-blue-100 text-sm leading-relaxed">
                  {m.desc}
                </p>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {m.metrics.map((metric, idx) => (
                    <li
                      key={idx}
                      className={`text-xs text-white bg-gradient-to-r ${m.color} px-3 py-1 rounded-full shadow`}
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final impact statement */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-sky-200 text-lg max-w-3xl mx-auto leading-relaxed">
            <span className="text-sky-400 font-semibold">EvoPay</span> begins as
            a reward-powered payment network, but scales into a{" "}
            <span className="text-sky-400 font-semibold">
              financial infrastructure layer
            </span>{" "}
            for digital tenge — bridging consumers, merchants, and institutions
            into a shared Web3 economy.
          </p>
          <p className="text-blue-100 mt-6 italic">
            “Kazakhstan’s next leap in digital finance starts with one tap —
            powered by KZTE.”
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

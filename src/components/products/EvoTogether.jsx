/* eslint-disable no-unused-vars */
import React from "react";
import { motion } from "framer-motion";

export default function EvoTogether() {
  return (
    <section
      id="evotogether"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0%,_rgba(2,6,23,1)_92%)] pointer-events-none" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-sky-500/20 blur-[180px] rounded-full animate-pulse-slow" />

      <motion.div
        className="max-w-6xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl font-bold text-sky-300">
            EvoTogether — Universal Rewards Network
          </h2>
          <p className="text-blue-100 mt-4 text-lg max-w-3xl mx-auto leading-relaxed">
            EvoTogether transforms every KZTE transaction into a loyalty
            opportunity. Users earn on-chain rewards instantly, redeemable
            across any merchant in the EvoPay ecosystem.
          </p>
        </div>

        {/* Mockup area */}
        <motion.div
          className="mt-12 relative group mx-auto rounded-xl overflow-hidden border border-blue-500/20 shadow-lg shadow-blue-800/30 max-w-3xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          viewport={{ once: true }}
        >
          <img
            src="/assets/evotogether_mockup.png"
            alt="EvoTogether rewards flow"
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
            <h3 className="text-sky-300 text-xl font-semibold mb-3">
              How It Works
            </h3>
            <ol className="list-decimal ml-5 space-y-2">
              <li>User pays any merchant via EvoPay QR.</li>
              <li>
                The system automatically mints KZTE cashback proportional to
                the transaction.
              </li>
              <li>Rewards appear instantly in the user’s wallet.</li>
              <li>
                User can spend those rewards at any merchant inside the network.
              </li>
            </ol>
          </div>

          {/* Why it matters */}
          <div>
            <h3 className="text-sky-300 text-xl font-semibold mb-3">
              Why It Matters
            </h3>
            <ul className="list-disc ml-5 space-y-2">
              <li>
                Unifies fragmented merchant reward systems into one shared
                on-chain layer.
              </li>
              <li>
                Users perceive cashback as real money (KZTE), increasing trust
                and daily use.
              </li>
              <li>
                Merchants attract repeat customers without managing separate
                loyalty infrastructure.
              </li>
              <li>
                Drives organic KZTE circulation and ecosystem growth.
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Closing tagline */}
        <motion.div
          className="mt-12 text-center text-sky-200 text-lg font-medium"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <p>
            <span className="text-sky-400 font-semibold">EvoTogether</span>{" "}
            turns every payment into a growth event — connecting users and
            merchants through shared value.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

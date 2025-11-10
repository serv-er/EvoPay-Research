/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { motion } from "framer-motion";

/**
 * SolutionOverview.jsx
 * Interactive solution section for EvoPay:
 * - Two clear modes: Simple (non-tech) / Technical (short)
 * - Explains 4 modules: EvoTogether, EvoFloat, EvoBridge, EvoRemit
 * - Detailed walkthrough for both audiences
 */

function ModuleCard({ title, subtitle, simple, technical, mode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="p-6 rounded-xl bg-blue-900/30 border border-blue-400/20 shadow-md shadow-blue-800/30 backdrop-blur-lg cursor-default hover:bg-blue-800/40 transition-all"
    >
      <h3 className="text-sky-300 text-xl font-semibold">{title}</h3>
      <p className="text-blue-100 mt-3 text-sm leading-relaxed">{subtitle}</p>

      {mode === "simple" ? (
        <div className="mt-4 text-blue-100">
          <strong className="text-sky-300 block mb-2">In simple words:</strong>
          <p className="text-sm leading-relaxed">{simple}</p>
        </div>
      ) : (
        <div className="mt-4 text-blue-200">
          <strong className="text-sky-300 block mb-2">Technical (short):</strong>
          <ul className="list-disc ml-5 text-sm space-y-1">
            {technical.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
}

export default function SolutionOverview() {
  const [mode, setMode] = useState("simple");

  return (
    <section
      id="product"
      className="relative p-24 flex flex-col items-center overflow-hidden"
    >
      {/* Background glow layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18)_0%,_rgba(2,6,23,1)_92%)] pointer-events-none" />
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-500/20 blur-[160px] rounded-full animate-pulse-slow" />

      {/* Main glass card */}
      <motion.div
        className="max-w-6xl w-full rounded-2xl p-8 bg-white/6 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
      >
        {/* Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-sky-300">
            EvoPay Solution Suite
          </h2>
          <p className="text-blue-100 mt-3 max-w-3xl mx-auto leading-relaxed">
            EvoPay connects users, merchants, and regulators through a modular
            ecosystem powered by KZTE — turning payments into an instant,
            borderless, and rewarding experience.
          </p>

          {/* Toggle */}
          <div className="mt-6 inline-flex rounded-full bg-white/5 p-1 border border-blue-400/10">
            <button
              onClick={() => setMode("simple")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                mode === "simple"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow"
                  : "text-blue-100/80"
              }`}
            >
              Simple (non-tech)
            </button>
            <button
              onClick={() => setMode("technical")}
              className={`ml-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                mode === "technical"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow"
                  : "text-blue-100/80"
              }`}
            >
              Technical (short)
            </button>
          </div>
        </div>

        {/* Modules grid */}
        <motion.div
          className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          <ModuleCard
            title="EvoTogether"
            subtitle="Cross-merchant loyalty mesh that makes every payment a reward event."
            simple="Users earn instant KZTE cashback usable at any merchant. Merchants gain loyal, repeat customers — no isolated reward apps or points."
            technical={[
              "Smart contracts issue KZTE cashback instantly per transaction.",
              "Portable reward tokens redeemable network-wide.",
              "Off-chain caps and audits ensure sustainability.",
            ]}
            mode={mode}
          />

          <ModuleCard
            title="EvoFloat"
            subtitle="Built-in liquidity tool for merchants — cash flow without paperwork."
            simple="Merchants receive micro-advances after each sale; repayments are auto-deducted from future receipts. Keeps small businesses liquid and independent."
            technical={[
              "Merchant receipts tokenized as escrow-backed claims.",
              "EvoFloat vault auto-advances capital based on trust score.",
              "Smart contract auto-deducts repayments from incoming receipts.",
            ]}
            mode={mode}
          />

          <ModuleCard
            title="EvoBridge"
            subtitle="Regulated KZTE↔Tenge convertibility bridge operated via Intebix."
            simple="Users and merchants can convert KZTE to Tenge instantly with zero manual steps — ensuring trust and real-world usability."
            technical={[
              "Reserve-backed issuance managed by regulated partners.",
              "Mint/burn hooks validate liquidity before transfers.",
              "Bank APIs reconcile fiat↔KZTE 1:1 on settlement.",
            ]}
            mode={mode}
          />

          <ModuleCard
            title="EvoRemit"
            subtitle="Cross-border corridor powered by KZTE for regional remittances."
            simple="Send or receive money internationally in seconds — with transparent fees and real-time tracking, cheaper than traditional remittance systems."
            technical={[
              "Routing engine optimizes corridor selection for cost & speed.",
              "LP-based hedging reduces FX slippage under 0.5%.",
              "Compliance layer enforces KYC and country restrictions.",
            ]}
            mode={mode}
          />
        </motion.div>

        {/* Walkthrough */}
        <motion.div
          className="mt-10 rounded-lg p-6 bg-white/5 border border-blue-400/10 backdrop-blur-md"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {mode === "simple" ? (
            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <h4 className="text-sky-300 font-semibold">
                  User Story — How EvoPay Works
                </h4>
                <ol className="mt-3 list-decimal ml-5 text-blue-100 space-y-2">
                  <li>User pays merchant in KZTE (via EvoPay QR scan).</li>
                  <li>Cashback credited instantly — visible in wallet.</li>
                  <li>Merchant gets settlement & optional EvoFloat advance.</li>
                  <li>User or merchant can cash out via EvoBridge.</li>
                  <li>Cross-border? EvoRemit sends same KZTE instantly abroad.</li>
                </ol>
              </div>
              <div>
                <h4 className="text-sky-300 font-semibold">
                  Why it matters
                </h4>
                <p className="mt-3 text-blue-100 leading-relaxed">
                  EvoPay brings financial inclusion without friction — a single
                  platform where value moves instantly, rewards stay tangible,
                  and small merchants access liquidity like never before.
                </p>
                <ul className="mt-4 list-disc ml-5 text-blue-200 text-sm space-y-1">
                  <li>Familiar UX — no crypto knowledge needed.</li>
                  <li>Rewards + liquidity = viral adoption loop.</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sky-300 font-semibold">
                  Technical Flow — Example (Payment + EvoFloat)
                </h4>
                <ol className="mt-3 list-decimal ml-5 text-blue-100 space-y-2 text-sm">
                  <li>Payment triggers KZTE transfer on-chain (mint/burn call).</li>
                  <li>Reward Engine issues cashback event logged via off-chain indexer.</li>
                  <li>Merchant settlement contract updates vault and credit score.</li>
                  <li>EvoFloat vault checks balance; issues advance if threshold met.</li>
                  <li>Repayments auto-routed on next incoming receipts.</li>
                </ol>
              </div>
              <div>
                <h4 className="text-sky-300 font-semibold">
                  Compliance & Risk Controls
                </h4>
                <ul className="mt-3 list-disc ml-5 text-blue-100 text-sm space-y-2">
                  <li>KYC/AML onboarding for users and merchants.</li>
                  <li>Intebix ensures fiat backing for every KZTE minted.</li>
                  <li>Rate limiters prevent reward abuse and float overuse.</li>
                  <li>Smart monitoring flags anomalies for human review.</li>
                </ul>
              </div>
            </div>
          )}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-8 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <a
            href="#demo"
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow"
          >
            See the Demo Flow
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

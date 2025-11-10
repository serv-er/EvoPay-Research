/* eslint-disable no-unused-vars */
import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { motion } from "framer-motion";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function MarketInsights() {
  const data = {
    labels: ["2019", "2020", "2021", "2022", "2023"],
    datasets: [
      {
        label: "Cashless Transactions (index)",
        data: [10, 25, 45, 75, 100],
        backgroundColor: "rgba(56,189,248,0.9)", // sky-400 glow
        borderRadius: 8,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#e0f2fe",
        },
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        ticks: { color: "#93c5fd", font: { size: 12 } },
        grid: { color: "rgba(59,130,246,0.1)" },
      },
      y: {
        ticks: { color: "#93c5fd", font: { size: 12 } },
        grid: { color: "rgba(59,130,246,0.1)" },
      },
    },
  };

  return (
    <section id="insights" className="relative py-20 flex flex-col items-center">
      {/* Soft radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.2)_0%,_rgba(2,6,23,1)_90%)] pointer-events-none"></div>

      {/* Animated wrapper */}
      <motion.div
        className="max-w-5xl w-full rounded-2xl p-10 bg-white/5 backdrop-blur-xl border border-blue-400/20 shadow-lg shadow-blue-900/30 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-sky-300 tracking-tight">
          Market Context & Insights
        </h2>
        <p className="text-blue-100 mt-4 text-lg leading-relaxed max-w-3xl">
          Kazakhstan’s fintech evolution is accelerating — QR payments and
          mobile-first behaviors are transforming commerce. EvoPay rides this
          momentum by aligning stablecoin infrastructure with local adoption
          trends.
        </p>

        <div className="mt-10 max-w-3xl mx-auto">
          <Bar data={data} options={options} />
        </div>

        <motion.div
          className="mt-8 text-center text-sky-200"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <p className="text-sm">
            Cashless payments grew 10× between 2019–2023 — the perfect runway
            for KZTE-backed digital value flow.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

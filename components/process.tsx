"use client";

import { motion } from "framer-motion";
import { Coffee, Flame, Leaf, Heart } from "lucide-react";

const steps = [
  {
    icon: Leaf,
    title: "Source",
    text: "We hand-select quality Arabica and Robusta beans from trusted growers.",
  },
  {
    icon: Flame,
    title: "Roast",
    text: "Small batches, roasted in-house to unlock each bean's natural character.",
  },
  {
    icon: Coffee,
    title: "Brew",
    text: "Every cup is ground fresh and brewed to order by our baristas.",
  },
  {
    icon: Heart,
    title: "Serve",
    text: "Delivered with care—whether you dine in, take away, or order online.",
  },
];

export default function Process() {
  return (
    <section className="bg-[#f3e9da] py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="section-eyebrow">From Farm to Cup</span>
          <h2 className="font-display mt-3 text-3xl lg:text-4xl font-semibold text-[#241509]">
            Our Craft, Step by Step
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl bg-white p-7 border border-black/5 hover:-translate-y-1 transition-all"
            >
              <span className="absolute top-5 right-6 font-display text-3xl font-semibold text-[#763919]/10">
                0{i + 1}
              </span>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919]">
                <step.icon size={22} />
              </div>
              <h3 className="font-display mt-5 text-lg font-semibold text-[#241509]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-[#241509]/60 leading-relaxed">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream pt-32 pb-20 lg:pt-44 lg:pb-28">
      {/* Decorative backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-grain" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          {/* Text Section */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
            className="text-center lg:text-left"
          >
            <motion.span
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="section-eyebrow justify-center lg:justify-start"
            >
              Est. Coffeehouse &amp; Roastery
            </motion.span>

            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="font-display mt-5 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-semibold text-[#241509]"
            >
              Coffee, brewed with
              <span className="block text-[#763919]">heritage &amp; bold flavor.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-6 text-base sm:text-lg text-[#241509]/70 max-w-lg mx-auto lg:mx-0"
            >
              From rich espresso shots to silky lattes, every cup at Nile Brew
              is sourced, roasted, and poured with care. Taste the difference
              of a coffee made to matter.
            </motion.p>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-9 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                href="/menu"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#763919] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#5c2b12]"
              >
                Explore Menu
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#763919]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#763919] transition-all hover:border-[#763919]"
              >
                Our Story
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-xs sm:text-sm font-medium text-[#241509]/60"
            >
              <span>100% Arabica Beans</span>
              <span className="h-1 w-1 rounded-full bg-[#763919]/40" />
              <span>Freshly Roasted Daily</span>
              <span className="h-1 w-1 rounded-full bg-[#763919]/40" />
              <span>Dine-in &amp; Delivery</span>
            </motion.div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-md">
              <div className="relative overflow-hidden rounded-[1.75rem] border border-black/5">
                <Image
                  src="/coffee16.jpg"
                  alt="Freshly poured latte art at Nile Brew"
                  width={600}
                  height={720}
                  priority
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="h-105 w-full object-cover sm:h-120"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-3 rounded-2xl bg-white px-5 py-4 border border-black/5"
              >
                <div className="h-10 w-10 shrink-0 rounded-full bg-[#763919]/10 flex items-center justify-center">
                  <span className="text-lg">☕</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#241509]">Small-batch roasted</p>
                  <p className="text-xs text-[#241509]/60">Crafted fresh, every single day</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

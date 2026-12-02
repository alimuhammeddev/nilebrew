"use client";

import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import { Coffee } from "lucide-react";

export default function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
      <div className="relative overflow-hidden rounded-4xl bg-[#2b1710] px-8 py-16 lg:py-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-grain opacity-40" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 mb-6"
        >
          <Coffee className="text-[#e8c77c]" size={22} />
        </motion.div>

        <motion.h2
          className="relative font-display text-2xl lg:text-4xl font-semibold text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true }}
        >
          Join the Nile Brew Circle
        </motion.h2>

        <motion.p
          className="relative mt-4 max-w-xl mx-auto text-base lg:text-lg text-white/70"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          viewport={{ once: true }}
        >
          Sign up now and be the first to hear about new blends, seasonal
          menus, and special offers crafted just for coffee lovers.
        </motion.p>

        <SignedOut>
          <SignInButton mode="modal">
            <motion.button
              className="relative mt-9 inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-[#763919] transition hover:bg-[#f3e9da] cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              viewport={{ once: true }}
            >
              Get Started
            </motion.button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <motion.button
            className="relative mt-9 inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-base font-semibold text-[#763919] cursor-default"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.2,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            viewport={{ once: true }}
          >
            You&apos;re In! Welcome Back
          </motion.button>
        </SignedIn>
      </div>
    </section>
  );
}

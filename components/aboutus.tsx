"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Coffee, Sprout, Users } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "What makes Nile Brew different?",
    answer:
      "Nile Brew blends premium coffee beans, artisan brewing techniques, and a warm atmosphere inspired by culture, creativity, and community.",
  },
  {
    question: "Do you offer food alongside coffee?",
    answer:
      "Yes! We serve a carefully curated menu of breakfast, brunch, and light meals that pair perfectly with our handcrafted drinks.",
  },
  {
    question: "Is Nile Brew a good place to work or meet?",
    answer:
      "Absolutely. Our space is designed for comfort—whether you're working remotely, hosting meetings, or catching up with friends.",
  },
  {
    question: "Do you offer takeaway and dine-in?",
    answer:
      "Yes, we offer both takeaway and dine-in services so you can enjoy Nile Brew wherever you are.",
  },
];

const values = [
  {
    icon: Coffee,
    title: "Our Coffee",
    text: "We source high quality beans and brew them to perfection, ensuring rich flavor in every sip.",
  },
  {
    icon: Sprout,
    title: "Our Space",
    text: "Warm, inviting, and thoughtfully designed—Nile Brew is your go-to spot to relax, work, or connect.",
  },
  {
    icon: Users,
    title: "Our People",
    text: "From baristas to guests, community is at the heart of everything we do.",
  },
];

export default function AboutUs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section className="relative overflow-hidden bg-cream pt-32 pb-20 lg:pt-40 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 bg-grain" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="section-eyebrow justify-center">Our Story</span>
            <h1 className="font-display mt-5 text-4xl lg:text-5xl font-semibold text-[#241509]">
              About Nile Brew
            </h1>
            <p className="mt-6 text-lg text-[#241509]/65">
              Nile Brew is more than a coffee shop—it&apos;s a place where
              flavor, comfort, and culture meet. Every cup is crafted with
              intention, and every visit feels like home.
            </p>
          </motion.div>

          {/* Values */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="rounded-2xl bg-white p-8 border border-black/5 hover:-translate-y-1 transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919]">
                  <item.icon size={22} />
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-[#241509]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[#241509]/60 text-sm leading-relaxed">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <div>
              <span className="section-eyebrow">Our Story</span>
              <h2 className="font-display mt-4 text-3xl lg:text-4xl font-semibold text-[#241509]">
                Timeless Café Culture, Reimagined
              </h2>
              <p className="mt-6 text-[#241509]/65 leading-relaxed">
                Nile Brew was born from a passion for exceptional coffee and
                meaningful moments. Inspired by timeless café culture, we
                created a space where people slow down, connect, and enjoy
                quality one cup at a time.
              </p>
            </div>
            <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden border border-black/5">
              <Image src="/story.jpg" alt="Nile Brew café interior" fill className="object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex flex-col items-center text-center">
              <span className="section-eyebrow justify-center">FAQ</span>
              <h2 className="font-display mt-4 text-3xl lg:text-4xl font-semibold text-[#241509]">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-12 space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-white border border-black/5 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex justify-between items-center gap-4 p-6 text-left cursor-pointer"
                  >
                    <span className="text-sm lg:text-base font-medium text-[#241509]">
                      {faq.question}
                    </span>
                    <span className="shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#763919]/10 text-[#763919] text-lg leading-none">
                      {openIndex === index ? "−" : "+"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-6 text-sm lg:text-base text-[#241509]/65"
                      >
                        {faq.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

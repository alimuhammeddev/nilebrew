"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    image: "/featured1.png",
    title: "Midnight Roast Blend",
    description:
      "A bold, deep roast crafted for late-night thinkers and coffee lovers.",
  },
  {
    id: 2,
    image: "/featured2.jpg",
    title: "Golden Sunrise Brew",
    description:
      "A smooth and uplifting blend perfect for starting your morning right.",
  },
  {
    id: 3,
    image: "/featured3.jpg",
    title: "Velvet Arabica Reserve",
    description: "A silky, full-bodied cup built for slow afternoons.",
  },
];

export default function FeaturedProduct() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-14"
        >
          <span className="section-eyebrow">Signature Selection</span>
          <h2 className="font-display mt-3 text-3xl lg:text-4xl font-semibold text-[#241509]">
            Featured Blends
          </h2>
          <p className="mt-3 max-w-xl text-[#241509]/65">
            A closer look at the roasts our baristas are proudest to serve
            this season.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(({ id, image, title, description }, index) => (
            <motion.div
              key={id}
              className="group relative overflow-hidden rounded-2xl border border-black/5"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: index * 0.12,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="relative aspect-4/5">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-display text-xl font-semibold">{title}</p>
                <p className="mt-1.5 text-sm text-white/80 max-w-60">{description}</p>
                <Link
                  href="/menu"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white text-[#241509] text-sm font-semibold px-4 py-2 transition-transform group-hover:-translate-y-0.5"
                >
                  Order now <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";

const images = [
  "/gallery1.jpg",
  "/gallery8.jpg",
  "/gallery2.jpg",
  "/gallery9.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
  "/gallery6.jpg",
  "/gallery7.jpg",
  "/gallery15.jpg",
  "/gallery12.jpg",
  "/gallery10.jpg",
  "/gallery14.jpg",
  "/gallery13.jpg",
  "/gallery11.jpg",
];

export default function GallerySection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="relative bg-cream pt-32 pb-24 lg:pt-40">
      <div className="pointer-events-none absolute inset-0 bg-grain" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <span className="section-eyebrow justify-center">Behind the Counter</span>
          <h1 className="font-display mt-5 text-4xl lg:text-5xl font-semibold text-[#241509]">
            Gallery
          </h1>
          <p className="mt-4 max-w-xl text-[#241509]/65">
            A glimpse into our cups, our space, and the moments that make
            Nile Brew home.
          </p>
        </motion.div>

        <div className="mt-14 columns-2 sm:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((src, index) => (
            <motion.button
              key={src}
              onClick={() => setActive(src)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: (index % 8) * 0.05, duration: 0.4 }}
              whileHover={{ scale: 1.02 }}
              className="block w-full break-inside-avoid overflow-hidden rounded-xl border border-black/5 cursor-pointer"
            >
              <Image
                src={src}
                alt={`Nile Brew gallery photo ${index + 1}`}
                width={400}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 sm:p-10"
          >
            <button
              aria-label="Close preview"
              onClick={() => setActive(null)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative max-w-3xl w-full max-h-[85vh] aspect-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active}
                alt="Nile Brew gallery preview"
                width={1000}
                height={1000}
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

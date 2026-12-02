"use client";

import Image from "next/image";
import Link from "next/link";
import products from "@/data/products";
import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import toast from "react-hot-toast";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 },
};

const homeProducts = products.filter((product) => product.showOnHome !== false);

export default function HomeProduct() {
  const { addToCart } = useCart();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12"
      >
        <div>
          <span className="section-eyebrow">Fan Favorites</span>
          <h2 className="font-display mt-3 text-3xl lg:text-4xl font-semibold text-[#241509]">
            Popular Coffee
          </h2>
          <p className="mt-3 max-w-md text-[#241509]/65">
            The blends our regulars keep coming back for—bold, smooth, and
            brewed to order.
          </p>
        </div>

        <Link
          href="/menu"
          className="group hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#763919]"
        >
          View full menu
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>

      {/* Product Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.05 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {homeProducts.map((product) => (
          <motion.div
            key={product.id}
            variants={cardVariants}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="group rounded-2xl bg-white border border-black/5 overflow-hidden"
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-5">
              <h3 className="font-display text-lg font-semibold text-[#241509]">
                {product.name}
              </h3>
              <p className="text-sm text-[#241509]/55 mt-1">{product.description}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-lg font-bold text-[#763919]">
                  ₦{product.price.toLocaleString()}
                </span>
                <button
                  onClick={() => {
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    });
                    toast.success(`${product.name} added to cart`);
                  }}
                  aria-label={`Add ${product.name} to cart`}
                  className="flex items-center justify-center h-10 w-10 rounded-full bg-[#763919]/10 text-[#763919] hover:bg-[#763919] hover:text-white transition-colors cursor-pointer"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-10 flex sm:hidden justify-center">
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 rounded-full bg-[#763919] text-white px-6 py-3 text-sm font-semibold"
        >
          View Full Menu <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

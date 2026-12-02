"use client";

import Image from "next/image";
import products from "@/data/products";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function MenuProduct() {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(8);
  const [prevSearch, setPrevSearch] = useState(search);

  if (search !== prevSearch) {
    setPrevSearch(search);
    setVisibleCount(8);
  }

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase())
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  const { addToCart } = useCart();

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
          <span className="section-eyebrow justify-center">The Menu</span>
          <h1 className="font-display mt-5 text-4xl lg:text-5xl font-semibold text-[#241509]">
            All Products
          </h1>
          <p className="mt-4 max-w-xl text-[#241509]/65">
            Browse our full lineup of roasts—search by name or flavor note to
            find your next favorite.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 flex justify-center"
        >
          <div className="relative w-full sm:w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#241509]/40"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-black/10 bg-white focus:outline-none focus:ring-2 focus:ring-[#763919]"
            />
          </div>
        </motion.div>

        {filteredProducts.length === 0 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center text-[#241509]/50 mt-16"
          >
            No products found matching your search.
          </motion.p>
        )}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {visibleProducts.map((product) => (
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
                <h2 className="font-display text-lg font-semibold text-[#241509]">
                  {product.name}
                </h2>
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

        {visibleCount < filteredProducts.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex justify-center"
          >
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="mt-12 inline-flex items-center justify-center rounded-full bg-[#763919] text-white px-7 py-3 text-sm font-semibold hover:bg-[#5c2b12] transition cursor-pointer"
            >
              See More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

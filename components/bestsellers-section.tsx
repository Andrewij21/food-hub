"use client";

import { motion } from "framer-motion";
import { Star, Plus } from "lucide-react";
import type { MenuItem, BestsellersProps } from "@/lib/types";

const bestsellers: MenuItem[] = [
  {
    id: 1,
    name: "Nasi Goreng Kampung",
    category: "Nasi",
    price: 45000,
    rating: 4.9,
    reviews: 324,
    image: "🍚",
    description: "Nasi goreng dengan bumbu tradisional",
    badge: "⭐ Terlaris",
  },
  {
    id: 2,
    name: "Ayam Bakar Madu",
    category: "Ayam",
    price: 55000,
    rating: 4.8,
    reviews: 256,
    image: "🍗",
    description: "Ayam bakar berlapis madu manis",
    badge: "🔥 Hot",
  },
  {
    id: 3,
    name: "Soto Ayam Tradisional",
    category: "Sup",
    price: 38000,
    rating: 4.7,
    reviews: 189,
    image: "🍲",
    description: "Soto ayam dengan kuah rempah tradisional",
    badge: "💯 Favorit",
  },
  {
    id: 4,
    name: "Rendang Daging",
    category: "Kari",
    price: 62000,
    rating: 4.9,
    reviews: 421,
    image: "🥘",
    description: "Rendang daging empuk dengan santan kental",
    badge: "👑 Premium",
  },
];

export default function BestsellersSection({ onAddToCart }: BestsellersProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Penjualan Terlaris
          </h2>
          <p className="text-muted-foreground">
            Menu favorit pelanggan kami yang paling populer
          </p>
        </motion.div>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {bestsellers.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-colors group relative"
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.98 }}
            >
              {product.badge && (
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full z-20">
                  {product.badge}
                </div>
              )}

              <div className="relative h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-6xl overflow-hidden">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                  className="text-6xl"
                >
                  {product.image}
                </motion.div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">
                  {product.name}
                </h3>

                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <span className="font-semibold text-sm text-foreground">
                    {product.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({product.reviews})
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-primary">
                    Rp {(product.price / 1000).toFixed(0)}K
                  </span>
                  <motion.button
                    onClick={() => onAddToCart(product)}
                    className="bg-primary text-primary-foreground p-2 rounded-full hover:bg-primary/90 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Plus className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

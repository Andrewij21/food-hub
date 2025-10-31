"use client";

import { motion, type Variants } from "framer-motion";
import type { Promo } from "@/lib/types";

const promos: Promo[] = [
  {
    id: 1,
    title: "Diskon 50% Menu Utama",
    description: "Untuk pembelian pertama kali",
    code: "PERTAMA50",
    discount: "50%",
    color: "from-red-500 to-orange-500",
  },
  {
    id: 2,
    title: "Gratis Ongkir Rp 50K",
    description: "Minimal pembelian Rp 100K",
    code: "GRATIS50",
    discount: "FREE",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    title: "Beli 2 Gratis 1",
    description: "Untuk paket bundel pilihan",
    code: "BELI2G1",
    discount: "33%",
    color: "from-purple-500 to-pink-500",
  },
];

export default function PromoSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Promo Spesial Minggu Ini
          </h2>
          <p className="text-muted-foreground">
            Jangan lewatkan kesempatan emas untuk hemat!
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {promos.map((promo: Promo) => (
            <motion.div
              key={promo.id}
              variants={itemVariants}
              className={`bg-gradient-to-br ${promo.color} rounded-2xl p-8 text-white cursor-pointer group overflow-hidden relative`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-white transition-opacity duration-300"></div>

              <div className="relative z-10">
                <div className="text-5xl font-bold mb-2">{promo.discount}</div>
                <h3 className="text-xl font-bold mb-2">{promo.title}</h3>
                <p className="text-sm opacity-90 mb-4">{promo.description}</p>
                <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-lg inline-block font-mono text-sm font-bold">
                  {promo.code}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

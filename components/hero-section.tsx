"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-20 md:py-32">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight text-balance">
              Makanan Lezat Dikirim ke Pintu Anda
            </h1>
            <p className="text-lg text-white/90 mb-8 text-pretty">
              Pesan makanan favorit Anda dari restoran terbaik di kota. Delivery
              cepat, harga terjangkau, dan kualitas terjamin.
            </p>
            <motion.button
              className="bg-white text-primary font-semibold px-8 py-3 rounded-full hover:shadow-lg transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Pesan Sekarang
            </motion.button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 md:h-full"
          >
            <div className="w-full h-full rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-5xl">
              🍽️
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

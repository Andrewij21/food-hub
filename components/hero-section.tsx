"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState } from "react";

/**
 * Komponen untuk model 3D Burger sederhana.
 * Dibuat hanya menggunakan bentuk geometri dasar.
 */
function SimpleBurgerModel() {
  const [sesameSeeds] = useState(() => {
    return [...Array(15)].map((_, i) => {
      const radius = 0.8;
      const angle = (i * Math.PI * 2) / 15;
      // Mengurangi random offset agar lebih rapi
      const randomOffset = Math.sin(i * 8) * 0.1;

      // Menghitung posisi Y mengikuti lengkungan roti
      // y = sqrt(r^2 - x^2) untuk membuat kurva setengah lingkaran
      const x = Math.cos(angle) * (radius + randomOffset);
      const z = Math.sin(angle) * (radius + randomOffset);
      const sphereRadius = 1.2; // Radius roti bagian atas
      const yOffset =
        0.1 +
        Math.sqrt(
          Math.max(0, 1 - (x * x + z * z) / (sphereRadius * sphereRadius))
        ) *
          0.2;

      return (
        <mesh
          key={`seed-${i}`}
          position={[x, yOffset, z]}
          rotation={[
            // Menyesuaikan rotasi agar biji wijen mengikuti lengkungan roti
            Math.PI / 2 + (x * x + z * z) * 0.5,
            0,
            angle,
          ]}
        >
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color="#FFF5E1" />
        </mesh>
      );
    });
  });

  return (
    <group position={[0, 0.8, 0]}>
      {/* Plate */}
      <mesh position={[0, -1, 0]}>
        <cylinderGeometry args={[2, 2.2, 0.1, 32]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <cylinderGeometry args={[1.8, 2, 0.1, 32]} />
        <meshStandardMaterial color="#F5F5F5" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Bottom Bun */}
      <mesh position={[0, -0.8, 0]}>
        <cylinderGeometry args={[1.2, 1.15, 0.3, 32]} />
        <meshStandardMaterial color="#FFB85F" roughness={0.6} />
      </mesh>

      {/* Lettuce */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.1, 1.15, 0.1, 32]} />
        <meshStandardMaterial color="#4CAF50" roughness={0.8} />
      </mesh>

      {/* Meat Patty */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.3, 32]} />
        <meshStandardMaterial color="#5D4037" roughness={0.7} metalness={0.2} />
      </mesh>

      {/* Cheese Slice */}
      <mesh position={[0, -0.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.6, 0.1, 1.6]} />
        <meshStandardMaterial color="#FDD835" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Tomato Slices */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.1, 32]} />
        <meshStandardMaterial color="#FF5252" roughness={0.5} />
      </mesh>

      {/* Top Bun */}
      <mesh position={[0, 0.1, 0]}>
        <sphereGeometry args={[1.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#FFB85F" roughness={0.6} />
      </mesh>

      {/* Sesame Seeds */}
      {/* {sesameSeeds} */}
    </group>
  );
}

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-secondary py-20 md:py-32">
      {/* Latar belakang tidak berubah */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Konten Kiri (Tidak berubah) */}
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

          {/* === BAGIAN KANAN (DIPERBARUI DENGAN BURGER 3D) === */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 md:h-full"
          >
            <div className="w-full h-full rounded-3xl bg-white/10 backdrop-blur-md border border-white/20">
              <Canvas>
                {/* 1. Pencahayaan */}
                <ambientLight intensity={1.5} />
                <directionalLight position={[1, 2, 3]} intensity={3} />
                <directionalLight position={[-1, -2, -3]} intensity={1.5} />

                {/* 2. Objek 3D Burger kita */}
                {/* Kita tidak perlu <Suspense> karena model ini tidak di-load */}
                <SimpleBurgerModel />

                {/* 3. Kontrol Kamera */}
                {/* Sekarang akan berfungsi penuh (rotasi X, Y, dan Z) */}
                <OrbitControls
                  enableZoom={false}
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={4}
                />
              </Canvas>
            </div>
          </motion.div>
          {/* === AKHIR BAGIAN KANAN === */}
        </div>
      </div>
    </section>
  );
}

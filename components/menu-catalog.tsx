"use client";

import { motion } from "framer-motion";
import { Star, Plus, Search } from "lucide-react";
import { useState, useMemo } from "react";
import type { MenuItem, MenuCatalogProps } from "@/lib/types";

const allMenuItems: MenuItem[] = [
  // Rice Dishes
  {
    id: 101,
    name: "Nasi Goreng Kampung",
    category: "Nasi",
    price: 45000,
    rating: 4.9,
    reviews: 324,
    image: "🍚",
    description: "Nasi goreng dengan bumbu tradisional",
  },
  {
    id: 102,
    name: "Nasi Kuning",
    category: "Nasi",
    price: 40000,
    rating: 4.7,
    reviews: 156,
    image: "🍚",
    description: "Nasi kuning aromatis dengan rempah pilihan",
  },
  {
    id: 103,
    name: "Nasi Biryani",
    category: "Nasi",
    price: 50000,
    rating: 4.8,
    reviews: 245,
    image: "🍚",
    description: "Nasi biryani India dengan daging premium",
  },
  // Chicken
  {
    id: 201,
    name: "Ayam Bakar Madu",
    category: "Ayam",
    price: 55000,
    rating: 4.8,
    reviews: 256,
    image: "🍗",
    description: "Ayam bakar berlapis madu manis",
  },
  {
    id: 202,
    name: "Ayam Goreng Crispy",
    category: "Ayam",
    price: 48000,
    rating: 4.6,
    reviews: 178,
    image: "🍗",
    description: "Ayam goreng dengan kulit yang renyah",
  },
  {
    id: 203,
    name: "Ayam Pop Cabe Garam",
    category: "Ayam",
    price: 52000,
    rating: 4.7,
    reviews: 198,
    image: "🍗",
    description: "Ayam pop dengan cabe garam yang gurih",
  },
  // Soup
  {
    id: 301,
    name: "Soto Ayam Tradisional",
    category: "Sup",
    price: 38000,
    rating: 4.7,
    reviews: 189,
    image: "🍲",
    description: "Soto ayam dengan kuah rempah tradisional",
  },
  {
    id: 302,
    name: "Bakso Malang",
    category: "Sup",
    price: 42000,
    rating: 4.5,
    reviews: 134,
    image: "🍲",
    description: "Bakso daging sapi berkuah gurih",
  },
  {
    id: 303,
    name: "Soto Betawi",
    category: "Sup",
    price: 45000,
    rating: 4.8,
    reviews: 267,
    image: "🍲",
    description: "Soto betawi kental dengan daging sapi",
  },
  // Curry
  {
    id: 401,
    name: "Rendang Daging",
    category: "Kari",
    price: 62000,
    rating: 4.9,
    reviews: 421,
    image: "🥘",
    description: "Rendang daging empuk dengan santan kental",
  },
  {
    id: 402,
    name: "Kari Ayam",
    category: "Kari",
    price: 52000,
    rating: 4.6,
    reviews: 142,
    image: "🥘",
    description: "Kari ayam dengan rempah pilihan",
  },
  {
    id: 403,
    name: "Gulai Tahu",
    category: "Kari",
    price: 35000,
    rating: 4.5,
    reviews: 98,
    image: "🥘",
    description: "Gulai tahu dalam santan gurih",
  },
  // Sides
  {
    id: 501,
    name: "Tempe Goreng",
    category: "Lauk",
    price: 18000,
    rating: 4.4,
    reviews: 156,
    image: "🟫",
    description: "Tempe goreng dengan bumbu khas",
  },
  {
    id: 502,
    name: "Sayur Asem",
    category: "Lauk",
    price: 22000,
    rating: 4.3,
    reviews: 89,
    image: "🥒",
    description: "Sayur asem dengan tamarind segar",
  },
  {
    id: 503,
    name: "Lumpia Goreng",
    category: "Lauk",
    price: 25000,
    rating: 4.6,
    reviews: 203,
    image: "🌯",
    description: "Lumpia goreng renyah dan lezat",
  },
];

const categories: string[] = ["Semua", "Nasi", "Ayam", "Sup", "Kari", "Lauk"];

export default function MenuCatalog({ onAddToCart }: MenuCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMenus = useMemo(() => {
    return allMenuItems.filter((item) => {
      const categoryMatch =
        selectedCategory === "Semua" || item.category === selectedCategory;

      // Perbaikan filter pencarian (mencari di nama ATAU deskripsi)
      const query = searchQuery.toLowerCase();
      const searchMatch =
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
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
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Menu Lengkap
          </h2>
          <p className="text-muted-foreground mb-8">
            Pilih dari berbagai kategori makanan favorit Anda
          </p>

          {/* Search Bar */}
          <div className="relative mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="text"
              placeholder="Cari di nama atau deskripsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto py-1 scrollbar-hide items-center">
            {categories.map((category) => (
              <motion.button
                key={category}
                // Perbaikan bug filter (reset pencarian saat ganti kategori)
                onClick={() => {
                  setSelectedCategory(category);
                  setSearchQuery("");
                }}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-foreground border border-border hover:border-primary"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Menu Grid */}
        <motion.div
          // --- PERBAIKAN ANIMASI ---
          // 'key' ini memaksa React untuk "membuat ulang"
          // komponen ini saat filter berubah,
          // sehingga animasi 'whileInView' berjalan kembali.
          key={selectedCategory + searchQuery}
          // --- AKHIR PERBAIKAN ---
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {filteredMenus.length > 0 ? (
            filteredMenus.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-colors group"
                whileHover={{ y: -8 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Image */}
                <div className="relative h-40 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center text-5xl overflow-hidden">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="text-5xl"
                  >
                    {product.image}
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="font-bold text-sm text-foreground mb-1 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                    {product.description}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-3 h-3 fill-accent text-accent" />
                    <span className="font-semibold text-xs text-foreground">
                      {product.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price and Button */}
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">
                      Rp {(product.price / 1000).toFixed(0)}K
                    </span>
                    <motion.button
                      onClick={() => onAddToCart(product)}
                      className="bg-primary text-primary-foreground p-1.5 rounded-full hover:bg-primary/90 transition-colors"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center">
              <p className="text-muted-foreground text-lg">
                Menu tidak ditemukan
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import type { FooterSection, FooterLink, ItemVariants } from "@/lib/types";

const footerSections: FooterSection[] = [
  {
    title: "Layanan",
    links: [
      { label: "Menu", href: "#" },
      { label: "Promo", href: "#" },
      { label: "Pesanan Saya", href: "#" },
    ],
  },
  {
    title: "Perusahaan",
    links: [
      { label: "Tentang Kami", href: "#" },
      { label: "Karir", href: "#" },
      { label: "Hubungi Kami", href: "#" },
    ],
  },
  {
    title: "Ikuti Kami",
    links: [
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
      { label: "Twitter", href: "#" },
    ],
  },
];

export default function Footer() {
  const itemVariants: ItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="font-bold text-lg mb-4">FoodHub</h3>
            <p className="text-sm opacity-80">
              Pesan makanan lezat dengan mudah dan cepat, langsung dari rumah
              Anda.
            </p>
          </motion.div>

          {footerSections.map((section: FooterSection, index: number) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              viewport={{ once: true }}
            >
              <h4 className="font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2 text-sm opacity-80">
                {section.links.map((link: FooterLink) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="hover:opacity-100 transition-opacity"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="border-t border-white/20 pt-8 text-center text-sm opacity-70"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.7 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <p>© 2025 FoodHub. Semua hak dilindungi.</p>
        </motion.div>
      </div>
    </footer>
  );
}

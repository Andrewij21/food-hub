"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";
import type { HeaderProps } from "@/lib/types";

export default function Header({ cartCount, onCartClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-lg">🍕</span>
            </div>
            <span className="font-bold text-xl text-foreground">FoodHub</span>
          </motion.div>

          {/* Desktop Menu */}
          {/* <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-6">
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                Menu
              </a>
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                Promo
              </a>
              <a
                href="#"
                className="text-foreground hover:text-primary transition-colors"
              >
                Tentang
              </a>
            </nav>
          </div> */}

          {/* Cart and Mobile Menu */}
          <div className="flex items-center gap-4">
            <motion.button
              onClick={onCartClick}
              className="relative p-2 rounded-full hover:bg-muted transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart className="w-6 h-6 text-primary" />
              {cartCount > 0 && (
                <motion.span
                  className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-muted"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            className="md:hidden pb-4 border-t border-border"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <nav className="flex flex-col gap-2 mt-2">
              <a
                href="#"
                className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                Menu
              </a>
              <a
                href="#"
                className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                Promo
              </a>
              <a
                href="#"
                className="px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
              >
                Tentang
              </a>
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}

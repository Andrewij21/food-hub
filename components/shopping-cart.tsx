"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2 } from "lucide-react";
import type { ShoppingCartProps } from "@/lib/types";

export default function ShoppingCart({
  items,
  onRemove,
  onQuantityChange,
  onCheckout,
  onClose,
}: ShoppingCartProps) {
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <motion.div
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-xl flex flex-col"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">
            Keranjang Belanja
          </h2>
          <motion.button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <X className="w-6 h-6" />
          </motion.button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-muted-foreground">Keranjang Anda kosong</p>
            </div>
          ) : (
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="bg-muted/50 rounded-lg p-4 border border-border"
                >
                  <div className="flex gap-3">
                    <div className="text-3xl">{item.image}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-foreground text-sm">
                        {item.name}
                      </h3>
                      <p className="text-primary font-bold">
                        Rp {(item.price / 1000).toFixed(0)}K
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <motion.button
                          onClick={() =>
                            onQuantityChange(item.id, item.quantity - 1)
                          }
                          className="p-1 hover:bg-muted rounded"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Minus className="w-4 h-4" />
                        </motion.button>
                        <span className="font-bold text-sm w-6 text-center">
                          {item.quantity}
                        </span>
                        <motion.button
                          onClick={() =>
                            onQuantityChange(item.id, item.quantity + 1)
                          }
                          className="p-1 hover:bg-muted rounded"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Plus className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          onClick={() => onRemove(item.id)}
                          className="ml-auto p-1 hover:bg-destructive/20 text-destructive rounded"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">
                Rp {(total / 1000).toFixed(0)}K
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Ongkir</span>
              <span className="font-semibold">Rp 15K</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-primary">
                Rp {((total + 15000) / 1000).toFixed(0)}K
              </span>
            </div>
          </div>
          <motion.button
            onClick={onCheckout}
            disabled={items.length === 0}
            className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            whileHover={{ scale: items.length > 0 ? 1.02 : 1 }}
            whileTap={{ scale: items.length > 0 ? 0.98 : 1 }}
          >
            Checkout
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

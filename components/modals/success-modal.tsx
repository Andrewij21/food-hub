"use client";

import { motion, AnimatePresence, type Variants } from "framer-motion";
import { CheckCircle, MapPin, User, Phone } from "lucide-react";
import type { SuccessModalProps } from "@/lib/types";

export default function SuccessModal({
  isOpen,
  onClose,
  orderData,
}: SuccessModalProps) {
  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-card rounded-2xl max-w-md w-full border border-border"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Success Icon */}
            <div className="pt-8 flex justify-center">
              <motion.div
                animate={{ scale: [0.9, 1.1, 1] }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <CheckCircle className="w-16 h-16 text-green-500" />
              </motion.div>
            </div>

            {/* Content */}
            <div className="p-6 text-center space-y-4">
              <motion.div variants={itemVariants}>
                <h2 className="text-2xl font-bold text-foreground">
                  Pesanan Berhasil!
                </h2>
                <p className="text-muted-foreground mt-2">
                  Terima kasih atas pesanan Anda
                </p>
              </motion.div>

              {/* Order Details */}
              <motion.div
                className="bg-muted/50 rounded-lg p-4 space-y-3 text-left"
                variants={itemVariants}
              >
                {orderData && (
                  <>
                    <div className="flex items-center gap-3">
                      <User className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">Nama</p>
                        <p className="text-sm font-semibold text-foreground">
                          {orderData.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Nomor Telepon
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {orderData.phone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Alamat Pengiriman
                        </p>
                        <p className="text-sm font-semibold text-foreground">
                          {orderData.address}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>

              {/* Message */}
              <motion.p
                className="text-sm text-muted-foreground"
                variants={itemVariants}
              >
                Pesanan Anda sedang disiapkan dan akan segera dikirim ke alamat
                yang Anda berikan.
              </motion.p>

              {/* Button */}
              <motion.button
                onClick={onClose}
                className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-primary/90 transition-colors mt-6"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                variants={itemVariants}
              >
                Kembali ke Beranda
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

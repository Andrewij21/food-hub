"use client";

import type React from "react";

import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, AlertCircle } from "lucide-react";
import { useState, useCallback } from "react";
import type { PaymentModalProps } from "@/lib/types";

export default function PaymentModal({
  isOpen,
  onClose,
  onSuccess,
  total,
}: PaymentModalProps) {
  const [cardNumber, setCardNumber] = useState<string>("");
  const [expiryDate, setExpiryDate] = useState<string>("");
  const [cvv, setCvv] = useState<string>("");
  const [cardName, setCardName] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleCardNumberChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, "");
      if (value.length <= 16) {
        setCardNumber(value.replace(/(\d{4})(?=\d)/g, "$1 "));
      }
    },
    []
  );

  const handleExpiryChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length >= 2) {
        value = value.slice(0, 2) + "/" + value.slice(2, 4);
      }
      if (value.length <= 5) {
        setExpiryDate(value);
      }
    },
    []
  );

  const handleCVVChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.replace(/\D/g, "");
      if (value.length <= 3) {
        setCvv(value);
      }
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError("");

      if (!cardNumber || cardNumber.replace(/\s/g, "").length !== 16) {
        setError("Nomor kartu tidak valid");
        return;
      }
      if (!expiryDate || expiryDate.length !== 5) {
        setError("Tanggal kadaluarsa tidak valid");
        return;
      }
      if (!cvv || cvv.length !== 3) {
        setError("CVV tidak valid");
        return;
      }
      if (!cardName.trim()) {
        setError("Nama pemegang kartu diperlukan");
        return;
      }

      setIsProcessing(true);
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsProcessing(false);
      onSuccess();
    },
    [cardNumber, expiryDate, cvv, cardName, onSuccess]
  );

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
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-foreground">Pembayaran</h2>
              <motion.button
                onClick={onClose}
                disabled={isProcessing}
                className="p-2 hover:bg-muted rounded-lg disabled:opacity-50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <X className="w-6 h-6" />
              </motion.button>
            </div>

            {/* Content */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Total */}
              <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-4 text-white mb-6">
                <p className="text-sm text-white/80 mb-1">Total Pembayaran</p>
                <h3 className="text-3xl font-bold">
                  Rp {((total + 15000) / 1000).toFixed(0)}K
                </h3>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  className="flex items-center gap-3 bg-destructive/10 border border-destructive/30 rounded-lg p-3"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0" />
                  <p className="text-sm text-destructive">{error}</p>
                </motion.div>
              )}

              {/* Card Number */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Nomor Kartu
                </label>
                <div className="relative">
                  <CreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    disabled={isProcessing}
                    className="w-full pl-12 pr-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Card Name */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">
                  Nama Pemegang Kartu
                </label>
                <input
                  type="text"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value.toUpperCase())}
                  placeholder="NAMA PEMILIK"
                  disabled={isProcessing}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                />
              </div>

              {/* Expiry and CVV */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Berlaku Hingga
                  </label>
                  <input
                    type="text"
                    value={expiryDate}
                    onChange={handleExpiryChange}
                    placeholder="MM/YY"
                    disabled={isProcessing}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    CVV
                  </label>
                  <input
                    type="text"
                    value={cvv}
                    onChange={handleCVVChange}
                    placeholder="123"
                    maxLength={3}
                    disabled={isProcessing}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isProcessing}
                className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors mt-6"
                whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                whileTap={{ scale: isProcessing ? 1 : 0.98 }}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-transparent border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    />
                    Memproses...
                  </div>
                ) : (
                  `Bayar Rp ${((total + 15000) / 1000).toFixed(0)}K`
                )}
              </motion.button>

              <p className="text-xs text-muted-foreground text-center">
                Ini adalah simulasi pembayaran. Data kartu Anda aman.
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

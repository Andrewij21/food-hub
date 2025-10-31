"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Truck, MapPin, Clock } from "lucide-react";
import { useEffect, useState } from "react";
import type { DeliveryModalProps, DeliveryStatus } from "@/lib/types";
import DeliveryAnimation from "@/components/delivery-animation";

export default function DeliveryModal({
  isOpen,
  onComplete,
  orderData,
}: DeliveryModalProps) {
  const [status, setStatus] = useState<DeliveryStatus>("preparing");
  const [orderId] = useState(() => Math.floor(Math.random() * 100000));
  const statuses: DeliveryStatus[] = [
    "preparing",
    "dispatched",
    "approaching",
    "completed",
  ];
  const statusLabels: Record<DeliveryStatus, string> = {
    preparing: "Menyiapkan Pesanan",
    dispatched: "Dalam Pengiriman",
    approaching: "Tiba dalam 5 menit",
    completed: "Pesanan Tiba",
  };

  useEffect(() => {
    if (!isOpen) return;

    const intervals = [2000, 4000, 6000].map((delay, index) =>
      setTimeout(() => {
        setStatus(statuses[index + 1]);
      }, delay)
    );

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 8000);

    return () => {
      intervals.forEach((interval) => clearTimeout(interval));
      clearTimeout(completeTimeout);
    };
  }, [isOpen, onComplete]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-card rounded-2xl max-w-md w-full border border-border overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="p-6 border-b border-border">
              <h2 className="text-2xl font-bold text-foreground">
                Pesanan Dalam Pengiriman
              </h2>
            </div>

            {/* Animation */}
            <div className="p-6">
              <DeliveryAnimation status={status} />

              {/* Status */}
              <div className="mt-6 text-center">
                <motion.div
                  key={status}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4"
                >
                  <h3 className="text-lg font-bold text-foreground">
                    {statusLabels[status]}
                  </h3>
                </motion.div>

                {/* Progress Bar */}
                <div className="flex gap-2 mb-6">
                  {statuses.map((s) => (
                    <motion.div
                      key={s}
                      className={`flex-1 h-2 rounded-full ${
                        statuses.indexOf(s) <= statuses.indexOf(status)
                          ? "bg-primary"
                          : "bg-muted"
                      }`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  ))}
                </div>

                {/* Details */}
                <div className="space-y-3 text-left bg-muted/50 rounded-lg p-4">
                  {orderData && (
                    <>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Tujuan
                          </p>
                          <p className="text-sm font-semibold text-foreground line-clamp-2">
                            {orderData.address}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Estimasi Tiba
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            {status === "completed"
                              ? "Sudah Tiba"
                              : "10-15 menit"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Nomor Pesanan
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            #ORD{orderId}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { motion } from "framer-motion";
import { Check, CircleAlert, ClipboardList, CreditCard, PackageCheck, Truck } from "lucide-react";

const steps = [
  { label: "Ordered", icon: ClipboardList },
  { label: "Paid", icon: CreditCard },
  { label: "Dispatched", icon: Truck },
  { label: "Delivered", icon: PackageCheck },
];

export function OrderJourney({ order }) {
  if (order.status === "cancelled" || order.status === "failed") {
    let message = "This order did not finish. The payment was not completed.";
    if (order.status === "cancelled") {
      message = "This order was cancelled.";
    }
    if (order.paymentStatus === "refund_pending") {
      message = "This order was cancelled. Your refund is pending.";
    }

    return (
      <p className="mt-5 flex items-center gap-2 rounded-2xl bg-rose-50 p-4 text-sm font-semibold text-rose-700">
        <CircleAlert size={18} /> {message}
      </p>
    );
  }

  // number of the step the order has reached (0 = Ordered)
  let current = 0;
  if (order.status === "confirmed") {
    current = 1;
  } else if (order.status === "dispatched") {
    current = 2;
  } else if (order.status === "delivered") {
    current = 3;
  }
  const percent = (current / 3) * 100;

  return (
    <div className="relative mt-6">
      <div className="absolute left-[12.5%] right-[12.5%] top-5 h-1 overflow-hidden rounded-full bg-line">
        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="h-full bg-[#1f6b3a]"
        />
      </div>

      <ol className="relative grid grid-cols-4">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const done = index < current || current === 3;
          const active = index === current && current < 3;

          let circleStyle = "bg-line text-muted";
          if (done) {
            circleStyle = "bg-[#1f6b3a] text-white";
          } else if (active) {
            circleStyle = "bg-[#d4ee7a] text-[#07130e]";
          }

          return (
            <li key={step.label} className="flex flex-col items-center gap-2" aria-current={active ? "step" : undefined}>
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.3, type: "spring" }}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full ${circleStyle}`}
              >
                {active && (
                  <motion.span
                    animate={{ scale: [1, 1.8], opacity: [0.7, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="absolute inset-0 rounded-full border-2 border-[#1f6b3a]"
                  />
                )}
                {done ? <Check size={20} /> : <Icon size={20} />}
              </motion.span>
              <span className="text-xs font-bold text-forest">{step.label}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
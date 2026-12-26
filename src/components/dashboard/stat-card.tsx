import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  iconBackground: string;
}

export function StatCard({
  label,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBackground,
}: StatCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
      className="verve-card p-5 transition-all duration-200 hover:shadow-soft"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-2xl font-bold tracking-tight">{value}</p>
        </div>

        <div
          className="flex h-11 w-11 items-center justify-center rounded-xl"
          style={{ color: iconColor, backgroundColor: iconBackground }}
        >
          <Icon size={21} />
        </div>
      </div>

      <p className="mt-3 text-xs text-muted">{description}</p>
    </motion.div>
  );
}
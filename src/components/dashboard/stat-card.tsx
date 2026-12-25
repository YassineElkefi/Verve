import type { LucideIcon } from "lucide-react";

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
  return (
    <div className="verve-card p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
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
    </div>
  );
}
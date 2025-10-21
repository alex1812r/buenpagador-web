import { LucideIcon } from "lucide-react";

export type TStatCardProps = {
  icon: LucideIcon;
  iconColor: string;
  iconBgColor: string;
  label: string;
  value: string | number;
};

export default function StatCard({
  icon: Icon,
  iconColor,
  iconBgColor,
  label,
  value,
}: TStatCardProps) {
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center gap-3 mb-2">
        <div
          className={`w-10 h-10 rounded-lg ${iconBgColor} flex items-center justify-center`}
        >
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div className="text-sm text-white/60">{label}</div>
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
    </div>
  );
}


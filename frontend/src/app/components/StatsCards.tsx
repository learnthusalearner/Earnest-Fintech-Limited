"use client";
import { motion } from "motion/react";
import { CheckCircle2, Circle, BarChart3 } from "lucide-react";

interface StatsCardsProps {
  stats: {
    total: number;
    completed: number;
    active: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const cards = [
    {
      label: "Total Tasks",
      value: stats.total,
      icon: BarChart3,
      color: "from-blue-500 to-indigo-600",
      bgColor: "bg-blue-50 dark:bg-blue-950/30",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      label: "Active",
      value: stats.active,
      icon: Circle,
      color: "from-orange-500 to-red-600",
      bgColor: "bg-orange-50 dark:bg-orange-950/30",
      iconColor: "text-orange-600 dark:text-orange-400",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle2,
      color: "from-green-500 to-emerald-600",
      bgColor: "bg-green-50 dark:bg-green-950/30",
      iconColor: "text-green-600 dark:text-green-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white/70 dark:bg-[#111827]/60 backdrop-blur-xl rounded-3xl border border-slate-200/50 dark:border-white/10 p-6 shadow-xl hover:shadow-2xl hover:-translate-y-1 group transition-all duration-300"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{card.label}</p>
              <motion.p
                key={card.value}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-3xl font-bold text-slate-900 dark:text-white"
              >
                {card.value}
              </motion.p>
              {card.label === "Completed" && stats.total > 0 && (
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                  {completionRate}% complete
                </p>
              )}
            </div>
            <div className={`w-14 h-14 rounded-2xl ${card.bgColor} flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner`}>
              <card.icon className={`w-7 h-7 ${card.iconColor}`} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

"use client";
import { motion } from "motion/react";
import { CheckCircle2, Circle, Pencil, Trash2, Clock } from "lucide-react";
import { Button } from "./ui/button";
import type { Task } from "../lib/api";
import { formatDistanceToNow } from "date-fns";

interface TaskCardProps {
  task: Task;
  index: number;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, index, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ delay: index * 0.05 }}
      className={`group bg-white/70 dark:bg-[#111827]/60 backdrop-blur-xl rounded-2xl border ${
        task.completed
          ? "border-slate-200/50 dark:border-white/5 opacity-75 grayscale-[0.5]"
          : "border-slate-200/50 dark:border-white/10 hover:border-blue-400/50 dark:hover:border-blue-500/50 hover:-translate-y-0.5"
      } p-5 shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
    >
      {/* Subtle hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:from-blue-500/[0.02] group-hover:via-transparent group-hover:to-transparent transition-colors duration-500 pointer-events-none" />
      
      <div className="flex items-start gap-4 relative z-10">
        {/* Checkbox */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className="mt-0.5 flex-shrink-0 transition-transform hover:scale-110"
        >
          {task.completed ? (
            <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
          ) : (
            <Circle className="w-6 h-6 text-slate-400 hover:text-blue-500 transition-colors" />
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3
              className={`text-lg font-semibold ${
                task.completed
                  ? "line-through text-slate-400 dark:text-slate-600"
                  : "text-slate-900 dark:text-white"
              }`}
            >
              {task.title}
            </h3>
            

          </div>

          {task.description && (
            <p
              className={`text-sm mb-3 ${
                task.completed
                  ? "text-slate-400 dark:text-slate-600"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {task.description}
            </p>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>
                {formatDistanceToNow(new Date(task.createdAt), { addSuffix: true })}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(task)}
                className="h-8 hover:bg-blue-50 dark:hover:bg-blue-950/30 hover:text-blue-600"
              >
                <Pencil className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task.id)}
                className="h-8 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

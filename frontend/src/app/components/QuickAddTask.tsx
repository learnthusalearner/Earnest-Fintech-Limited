"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import type { Task } from "../lib/api";

interface QuickAddTaskProps {
  onCreateTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => Promise<void>;
}

export function QuickAddTask({ onCreateTask }: QuickAddTaskProps) {
  const [title, setTitle] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || isLoading) return;

    setIsLoading(true);
    try {
      await onCreateTask({
        title: title.trim(),
        description: "",
        completed: false,
      });
      setTitle("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-blue-900/20 dark:shadow-indigo-900/30 border border-white/20"
    >
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white/20 blur-3xl rounded-full" />
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-inner">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white tracking-wide">Quick Add</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="flex gap-3 relative z-10">
        <Input
          placeholder="What needs to be done?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isLoading}
          className="flex-1 h-12 bg-white/10 dark:bg-black/20 backdrop-blur-md border-white/20 text-white placeholder:text-white/70 focus-visible:ring-white/50 text-base sm:text-lg rounded-xl transition-all"
        />
        <Button
          type="submit"
          disabled={!title.trim() || isLoading}
          className="h-12 px-6 bg-white text-indigo-600 hover:bg-white/90 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 rounded-xl font-semibold"
        >
          {isLoading ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full"
            />
          ) : (
            <>
              <Plus className="w-4 h-4 mr-2" />
              Add
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
}

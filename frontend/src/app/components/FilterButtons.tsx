"use client";
import { CheckCircle2, Circle, List, ArrowUpDown } from "lucide-react";
import { Button } from "./ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

type FilterType = "all" | "active" | "completed";
type SortType = "recent" | "title";

interface FilterButtonsProps {
  filter: FilterType;
  sortBy: SortType;
  onFilterChange: (filter: FilterType) => void;
  onSortChange: (sort: SortType) => void;
}

export function FilterButtons({
  filter,
  sortBy,
  onFilterChange,
  onSortChange,
}: FilterButtonsProps) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
      <div className="flex items-center gap-2 flex-wrap bg-slate-100/50 dark:bg-slate-800/50 p-1.5 rounded-2xl backdrop-blur-sm border border-slate-200/50 dark:border-white/5">
        <div className="flex gap-1">
          <Button
            variant={filter === "all" ? "default" : "ghost"}
            size="sm"
            onClick={() => onFilterChange("all")}
            className={`rounded-xl transition-all duration-300 ${
              filter === "all"
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md hover:shadow-lg hover:scale-105"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
            }`}
          >
            <List className="w-4 h-4 mr-2" />
            All
          </Button>
          <Button
            variant={filter === "active" ? "default" : "ghost"}
            size="sm"
            onClick={() => onFilterChange("active")}
            className={`rounded-xl transition-all duration-300 ${
              filter === "active"
                ? "bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md hover:shadow-lg hover:scale-105"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
            }`}
          >
            <Circle className="w-4 h-4 mr-2" />
            Active
          </Button>
          <Button
            variant={filter === "completed" ? "default" : "ghost"}
            size="sm"
            onClick={() => onFilterChange("completed")}
            className={`rounded-xl transition-all duration-300 ${
              filter === "completed"
                ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-md hover:shadow-lg hover:scale-105"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
            }`}
          >
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Completed
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-600 dark:text-slate-400">Sort:</span>
        <Select value={sortBy} onValueChange={(value) => onSortChange(value as SortType)}>
          <SelectTrigger className="w-[140px] h-9">
            <ArrowUpDown className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recent</SelectItem>
            <SelectItem value="title">Title</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.92 }}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#172B4E]/18 bg-white text-[#172B4E] transition-colors hover:border-[#D6AF38] hover:text-[#9C7614] dark:border-[#D6AF38]/35 dark:bg-[#132546] dark:text-[#FAF3DB] dark:hover:bg-[#1B325B] ${
        compact ? "h-10 w-10" : "h-10 px-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
      }`}
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-[#D6AF38]" aria-hidden="true" />
          {!compact && <span className="hidden xl:inline">Light</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-[#172B4E]" aria-hidden="true" />
          {!compact && <span className="hidden xl:inline">Dark</span>}
        </>
      )}
    </motion.button>
  );
}

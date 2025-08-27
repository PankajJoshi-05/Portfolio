import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="ml-2 px-3 py-2 rounded-md border dark:border-gray-700"
    >
      {theme === "light" ? "Dark" : "Light"}
    </motion.button>
  );
}

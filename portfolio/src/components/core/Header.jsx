import React from "react";
import { motion } from "framer-motion";
import ThemeToggle from "../ui/ThemeToggle";
import { fadeIn } from "../../utils/motionVariants";

export default function Header() {
  return (
    <motion.header
      variants={fadeIn}
      className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between"
    >
      <div className="text-xl font-semibold tracking-tight">Pankaj Joshi</div>
      <nav className="flex items-center gap-4">
        <a href="#projects" className="hidden md:inline-block hover:underline">Projects</a>
        <a href="#about" className="hidden md:inline-block hover:underline">About</a>
        <a href="#contact" className="hidden md:inline-block hover:underline">Contact</a>
        <ThemeToggle />
      </nav>
    </motion.header>
  );
}

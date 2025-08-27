import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section id="about" className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
      <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl border dark:border-gray-700 shadow-sm">
        <h2 className="text-2xl font-bold">About me</h2>
        <p className="mt-4 text-sm leading-relaxed">
       "I’m a full-stack developer passionate about building end-to-end web applications. I enjoy creating clean, performant UIs, designing efficient backend APIs, and delivering seamless user experiences."
        </p>
      </motion.div>
    </motion.section>
  );
}

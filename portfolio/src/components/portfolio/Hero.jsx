import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12"
    >
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Hi, I’m Pankaj Joshi — a Full Stack Developer
        </h1>
        <motion.p whileInView={{ opacity: [0, 1] }} transition={{ duration: 1 }} className="mt-4 max-w-xl">
          "I build fast, scalable, and maintainable web applications. I love working across both frontend and backend, creating clean UIs, efficient APIs, and full-stack solutions that deliver seamless user experiences."
        </motion.p>
        <div className="mt-6 flex gap-3">
          <motion.a whileHover={{ scale: 1.1 }} href="#projects" className="inline-flex items-center px-4 py-2 rounded-md bg-blue-600 text-white">
            View projects
          </motion.a>
          <motion.a whileHover={{ scale: 1.1 }} href="#contact" className="inline-flex items-center px-4 py-2 rounded-md border">
            Hire me
          </motion.a>
        </div>
      </div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="p-6 rounded-2xl bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm"
      >
        <h3 className="font-semibold">Quick facts</h3>
        <ul className="mt-3 space-y-2 text-sm">
          <li>Location: India</li>
          <li>Open to: Full-time / Freelance</li>
          <li>Contact: <a href="mailto:youremail@example.com" className="underline">joshipankaj9456@gmail.com</a></li>
        </ul>
      </motion.div>
    </motion.section>
  );
}

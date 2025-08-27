import React from "react";
import { motion } from "framer-motion";

const projects = [
 {id: 1,
    title: "Realtime Chat App",
    desc: "A full-featured chat application using MERN stack, Socket.IO, and Zustand for state management. Supports one-on-one and group chats with real-time updates.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Socket.IO", "Zustand"],
    link: "https://github.com/PankajJoshi-05/Multi-Threaded-Chat-App",
  },
  {
    id: 2,
    title: "Online Bookstore",
    desc: "An e-commerce platform built with MERN stack. Features admin and user profiles, product management, and Redux for state management.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    link: "https://github.com/PankajJoshi-05/Book-Store",
  },
   {
    id: 3,
    title: "E-Commerce Store",
    desc: "A full-stack e-commerce application with product listings, shopping cart, payment integration, and user authentication using MERN stack.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Stripe"],
    link: "#",
  },
];

export default function Projects() {
  return (
    <motion.section id="projects" className="mt-12">
      <h2 className="text-2xl font-bold">Projects</h2>
      <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(p => (
          <motion.a
            key={p.id}
            whileHover={{ y: -8, boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }}
            href={p.link}
            className="block rounded-xl p-4 bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm transition-transform"
          >
            <div className="h-36 bg-gray-100 dark:bg-gray-700 rounded-md flex items-center justify-center text-sm">{p.title}</div>
            <h3 className="mt-3 font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm opacity-80">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map(t => (<span key={t} className="text-xs px-2 py-1 rounded-md border">{t}</span>))}
            </div>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
}

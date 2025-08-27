import React from "react";
import { motion } from "framer-motion";

const skills = ["JavaScript", "React", "Node.js", "Express.js","MongoDB", "Sql","Next.js","TypeScript", "Tailwind CSS","Redux","Zustand"];

export default function Skills() {
  return (
    <motion.aside whileHover={{ scale: 1.02 }} className="p-6 rounded-2xl bg-white dark:bg-gray-800 border dark:border-gray-700 shadow-sm">
      <h3 className="font-semibold">Skills</h3>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        {skills.map(s => (<div key={s} className="px-2 py-1 rounded-md border text-center">{s}</div>))}
      </div>
    </motion.aside>
  );
}

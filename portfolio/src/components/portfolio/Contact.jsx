import React from "react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.section id="contact" className="mt-12">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold">Contact</h2>
        <form
          className="mt-6 grid grid-cols-1 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.target);
            const name = data.get("name");
            const email = data.get("email");
            const msg = data.get("message");
            window.location.href = `mailto:joshipankaj9456@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${name} (${email})`)}&body=${encodeURIComponent(msg)}`;
          }}
        >
          <motion.input whileFocus={{ scale: 1.02 }} name="name" required placeholder="Your name" className="px-4 py-3 rounded-md border bg-white dark:bg-gray-900" />
          <motion.input whileFocus={{ scale: 1.02 }} name="email" type="email" required placeholder="you@example.com" className="px-4 py-3 rounded-md border bg-white dark:bg-gray-900" />
          <motion.textarea whileFocus={{ scale: 1.02 }} name="message" rows={5} required placeholder="Brief message" className="px-4 py-3 rounded-md border bg-white dark:bg-gray-900" />
          <motion.button whileHover={{ scale: 1.1 }} type="submit" className="px-4 py-2 rounded-md bg-green-600 text-white">Send message</motion.button>
        </form>
      </div>
    </motion.section>
  );
}

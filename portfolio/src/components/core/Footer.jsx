import React from "react";

export default function Footer() {
  return (
    <footer className="mt-16 text-sm opacity-80">
      <div className="flex items-center justify-between">
        <div>© {new Date().getFullYear()} Pankaj Joshi</div>
        <div>Made with React • Tailwind</div>
      </div>
    </footer>
  );
}

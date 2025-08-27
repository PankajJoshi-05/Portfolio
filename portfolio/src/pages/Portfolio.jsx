import React from "react";
import Header from "../components/core/Header";
import Footer from "../components/core/Footer";
import Hero from "../components/portfolio/Hero";
import Projects from "../components/portfolio/Projects";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import Contact from "../components/portfolio/Contact";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors">
      <Header />
      <main className="max-w-6xl mx-auto px-6 pb-20">
        <Hero />
        <Projects />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <About />
          <Skills />
        </div>
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

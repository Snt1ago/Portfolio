// components/layout/Navigation.jsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { scrollToSection } from "../../utils/scrollUtils.js";

const Navigation = ({ activeSection, personalData }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Inicio", sectionId: "hero" },
    { label: "Proyectos", sectionId: "projects" },
    { label: "Sobre Mí", sectionId: "about" },
    { label: "Experiencia", sectionId: "experience" },
    { label: "Contacto", sectionId: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 glass shadow-lg shadow-black/10"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="group flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-stratos-500 to-clover-500 flex items-center justify-center text-white font-outfit font-bold text-sm group-hover:scale-110 transition-transform">
              SI
            </div>
            <span className="font-outfit font-bold text-tiburon-50 text-lg hidden sm:block">
              {personalData.name.split(" ")[0]}
            </span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                onClick={() => scrollToSection(item.sectionId)}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeSection === item.sectionId
                    ? "text-clover-400"
                    : "text-tiburon-300 hover:text-tiburon-50"
                }`}
              >
                {item.label}
                {activeSection === item.sectionId && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-clover-400" />
                )}
              </button>
            ))}
            <a
              href={`mailto:${personalData.email}`}
              className="ml-4 px-5 py-2 rounded-full bg-gradient-to-r from-stratos-600 to-stratos-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-stratos-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              Hablemos
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-xl glass text-tiburon-200 hover:text-tiburon-50 transition-colors"
            aria-label="Toggle menu"
          >
            <span
              className={`absolute transition-all duration-300 ${isOpen ? "rotate-0 opacity-100" : "rotate-90 opacity-0"}`}
            >
              <X size={20} />
            </span>
            <span
              className={`absolute transition-all duration-300 ${isOpen ? "-rotate-90 opacity-0" : "rotate-0 opacity-100"}`}
            >
              <Menu size={20} />
            </span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div className="glass rounded-2xl p-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.sectionId}
                onClick={() => {
                  scrollToSection(item.sectionId);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeSection === item.sectionId
                    ? "bg-stratos-500/20 text-clover-400"
                    : "text-tiburon-300 hover:bg-tiburon-800/50 hover:text-tiburon-50"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={`mailto:${personalData.email}`}
              className="block text-center px-4 py-3 mt-2 rounded-xl bg-gradient-to-r from-stratos-600 to-stratos-500 text-white text-sm font-semibold"
            >
              Hablemos
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

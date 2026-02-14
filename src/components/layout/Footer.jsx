// components/layout/Footer.jsx
import React from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { scrollToSection } from "../../utils/scrollUtils.js";

const Footer = ({ personalData }) => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Inicio", id: "hero" },
    { label: "Proyectos", id: "projects" },
    { label: "Sobre Mí", id: "about" },
    { label: "Contacto", id: "contact" },
  ];

  return (
    <footer className="relative border-t border-tiburon-800/50">
      {/* Gradient line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-stratos-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left — Brand */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-stratos-500 to-clover-500 flex items-center justify-center text-white font-outfit font-bold text-xs">
                SI
              </div>
              <span className="font-outfit font-bold text-tiburon-100 text-base">
                Santiago Icasuriaga
              </span>
            </div>
            <p className="text-sm text-tiburon-400">
              Front-end Developer · Uruguay
            </p>
          </div>

          {/* Center — Nav */}
          <div className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-sm text-tiburon-400 hover:text-clover-400 transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right — Social + Back to top */}
          <div className="flex items-center gap-4">
            <a
              href={personalData?.github || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-tiburon-400 hover:text-tiburon-50 hover:bg-tiburon-800 transition-all"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={personalData?.linkedin || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-tiburon-400 hover:text-tiburon-50 hover:bg-tiburon-800 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={`mailto:${personalData?.email || ""}`}
              className="p-2 rounded-lg text-tiburon-400 hover:text-tiburon-50 hover:bg-tiburon-800 transition-all"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <button
              onClick={() => scrollToSection("hero")}
              className="ml-2 p-2 rounded-lg bg-tiburon-800 text-tiburon-300 hover:text-clover-400 hover:bg-tiburon-700 transition-all"
              aria-label="Volver arriba"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-tiburon-800/50 text-center">
          <p className="text-xs text-tiburon-500">
            © {currentYear} Santiago Icasuriaga. Diseñado y desarrollado por{" "}
            <strong className="text-tiburon-50">Snt1ago</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

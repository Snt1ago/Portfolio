// components/sections/Hero.jsx
import React, { useEffect, useState } from "react";
import { ChevronDown, Github, Linkedin, Mail } from "lucide-react";
import { scrollToSection } from "../../utils/scrollUtils.js";

const Hero = ({ personalData, isVisible }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const fullTitle = personalData.title;

  useEffect(() => {
    if (!isVisible) return;
    if (titleIndex >= fullTitle.length) return;
    const timeout = setTimeout(() => {
      setTitleIndex((prev) => prev + 1);
    }, 60);
    return () => clearTimeout(timeout);
  }, [isVisible, titleIndex, fullTitle]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Animated gradient blobs */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-stratos-600/20 blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-clover-500/15 blur-[100px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-stratos-900/30 blur-[160px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light mb-8">
            <span className="w-2 h-2 rounded-full bg-clover-400 animate-pulse-glow" />
            <span className="text-sm text-tiburon-300 font-medium">
              Disponible para proyectos
            </span>
          </div>

          {/* Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-outfit font-bold text-tiburon-50 mb-4 tracking-tight">
            {personalData.name.split(" ")[0]}{" "}
            <span className="text-gradient">
              {personalData.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>

          {/* Typewriter title */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-outfit font-semibold text-stratos-400 mb-6 h-10">
            {fullTitle.slice(0, titleIndex)}
            <span className="inline-block w-0.5 h-6 bg-stratos-400 ml-1 animate-pulse" />
          </h2>

          {/* Tagline */}
          <p
            className={`text-base sm:text-lg text-tiburon-300 max-w-2xl mx-auto mb-10 leading-relaxed transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            {personalData.tagline}
          </p>

          {/* CTA + Social */}
          <div
            className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-stratos-600 to-stratos-500 text-white font-semibold hover:shadow-xl hover:shadow-stratos-500/20 transition-all duration-300 hover:-translate-y-1 inline-flex items-center gap-2"
            >
              Ver Proyectos
              <ChevronDown
                size={18}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 rounded-full border border-tiburon-600 text-tiburon-200 font-semibold hover:border-tiburon-400 hover:text-tiburon-50 transition-all duration-300"
            >
              Contáctame
            </button>
          </div>

          {/* Social pills */}
          <div
            className={`flex justify-center gap-3 transition-all duration-1000 delay-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-5"
            }`}
          >
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-light text-tiburon-300 hover:text-tiburon-50 hover:bg-tiburon-800 transition-all duration-300 hover:-translate-y-1"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl glass-light text-tiburon-300 hover:text-stratos-400 hover:bg-stratos-950/50 transition-all duration-300 hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${personalData.email}`}
              className="p-3 rounded-xl glass-light text-tiburon-300 hover:text-clover-400 hover:bg-clover-950/50 transition-all duration-300 hover:-translate-y-1"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-tiburon-600 flex justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-tiburon-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

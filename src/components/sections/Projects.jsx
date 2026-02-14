// components/sections/Projects.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ExternalLink,
  Github,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const Projects = ({ projects, isVisible }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = (index) => {
    const max = projects.length - 1;
    if (index < 0) return setCurrentIndex(max);
    if (index > max) return setCurrentIndex(0);
    setCurrentIndex(index);
  };

  return (
    <section id="projects" className="relative py-24">
      {/* Subtle bg glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-stratos-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Section header */}
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-stratos-400 bg-stratos-500/10 border border-stratos-500/20 mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-tiburon-50 mb-4">
              Proyectos <span className="text-gradient">Destacados</span>
            </h2>
            <p className="text-tiburon-400 max-w-xl mx-auto">
              Interfaces web diseñadas con enfoque en rendimiento, usabilidad y
              experiencia de usuario.
            </p>
          </div>

          {/* Carousel container */}
          <div className="relative">
            {/* Arrows — always visible */}
            <button
              onClick={() => goTo(currentIndex - 1)}
              className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass text-tiburon-200 hover:text-tiburon-50 hover:bg-tiburon-700/60 transition-all shadow-lg shadow-black/20"
              aria-label="Proyecto anterior"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={() => goTo(currentIndex + 1)}
              className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full glass text-tiburon-200 hover:text-tiburon-50 hover:bg-tiburon-700/60 transition-all shadow-lg shadow-black/20"
              aria-label="Siguiente proyecto"
            >
              <ChevronRight size={22} />
            </button>

            {/* Track */}
            <div className="overflow-hidden rounded-2xl">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {projects.map((project) => (
                  <div key={project.id} className="w-full flex-shrink-0">
                    <div className="group relative rounded-2xl overflow-hidden bg-tiburon-900/80 border border-tiburon-800/50">
                      {/* Image — full width */}
                      <div className="relative h-64 sm:h-80 md:h-[420px] overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-tiburon-950 via-tiburon-950/50 to-transparent" />
                      </div>

                      {/* Content overlay bottom */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
                          <div className="max-w-xl">
                            <h3 className="text-xl sm:text-2xl font-outfit font-bold text-tiburon-50 mb-2">
                              {project.shortTitle || project.title}
                            </h3>
                            <p className="text-sm text-tiburon-300 leading-relaxed mb-3 line-clamp-2">
                              {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {project.tech.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-3 py-1 text-xs font-medium rounded-full bg-tiburon-800/80 text-tiburon-300 border border-tiburon-700/50"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs font-semibold text-clover-400">
                              {project.metrics}
                            </p>
                          </div>

                          {/* Action buttons */}
                          <div className="flex flex-wrap gap-3 shrink-0">
                            {project.slug && (
                              <Link
                                to={`/proyecto/${project.slug}`}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-stratos-600 to-stratos-500 text-white text-sm font-semibold hover:shadow-lg hover:shadow-stratos-500/25 transition-all duration-300 hover:-translate-y-0.5"
                              >
                                Ver más
                                <ArrowRight size={16} />
                              </Link>
                            )}
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-tiburon-100 text-sm font-semibold hover:bg-tiburon-700/60 transition-all duration-300 hover:-translate-y-0.5"
                            >
                              <Github size={16} />
                              Código
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dots — show when multiple */}
            {projects.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {projects.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? "bg-stratos-400 w-8"
                        : "bg-tiburon-600 w-2 hover:bg-tiburon-400"
                    }`}
                    aria-label={`Ir al proyecto ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

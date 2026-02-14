// components/sections/About.jsx
import React from "react";
import { Globe, Code, Paintbrush, Calendar } from "lucide-react";
import SkillBadge from "../ui/SkillBadge.jsx";

const About = ({ skills, isVisible }) => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Globe,
      skills: skills.frontend,
      variant: "primary",
    },
    {
      title: "Herramientas",
      icon: Code,
      skills: skills.backend,
      variant: "secondary",
    },
    {
      title: "Diseño",
      icon: Paintbrush,
      skills: skills.tools,
      variant: "tertiary",
    },
  ];

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* BG accent */}
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-clover-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-clover-400 bg-clover-500/10 border border-clover-500/20 mb-4">
              Sobre Mí
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-tiburon-50 mb-4">
              Desarrollador <span className="text-gradient">apasionado</span>
            </h2>
          </div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Bio — 3 cols */}
            <div className="lg:col-span-3 space-y-6">
              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-outfit font-bold text-tiburon-50 mb-4">
                  Creando interfaces que importan
                </h3>
                <p className="text-tiburon-300 leading-relaxed mb-4">
                  Soy Santiago Icasuriaga, un desarrollador web front-end. Me
                  especializo en crear interfaces web modernas, responsive y
                  centradas en la experiencia del usuario.
                </p>
                <p className="text-tiburon-300 leading-relaxed mb-6">
                  Mi enfoque combina diseño visual atractivo con código limpio y
                  optimizado. Cada proyecto que desarrollo prioriza el SEO,
                  rendimiento, la usabilidad y la accesibilidad.
                </p>
                <div className="flex items-center gap-3 text-clover-400">
                  <Calendar size={18} />
                  <span className="text-sm font-medium">
                    Disponible para nuevos proyectos
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  // { number: "10+", label: "Proyectos" },
                  { number: "100%", label: "Responsive" },
                  { number: "4+", label: "Años aprendiendo" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="glass rounded-xl p-4 text-center"
                  >
                    <div className="text-2xl font-outfit font-bold text-gradient">
                      {stat.number}
                    </div>
                    <div className="text-xs text-tiburon-400 mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills — 2 cols */}
            <div className="lg:col-span-2 space-y-6">
              {skillCategories.map((category) => {
                const IconComponent = category.icon;
                return (
                  <div key={category.title} className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2 rounded-lg bg-tiburon-800">
                        <IconComponent size={18} className="text-tiburon-200" />
                      </div>
                      <h4 className="text-sm font-semibold text-tiburon-200 uppercase tracking-wider">
                        {category.title}
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <SkillBadge
                          key={skill}
                          skill={skill}
                          variant={category.variant}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

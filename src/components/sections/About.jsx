// components/sections/About.jsx
import React from "react";
import {
  Globe,
  Code,
  Paintbrush,
  Calendar,
  Laptop,
  Wrench,
} from "lucide-react";
import SkillBadge from "../ui/SkillBadge.jsx";
import { portfolioData } from "../../data/portfolioData.js";

const About = ({ skills, isVisible }) => {
  const { personal } = portfolioData;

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
              Biografía y <span className="text-gradient">Habilidades</span>
            </h2>
          </div>

          {/* Content grid */}
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Bio & Image - 5 cols */}
            <div className="lg:col-span-5 space-y-8">
              {/* Profile Image card */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-stratos-500 to-clover-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-tiburon-950/60 to-transparent opacity-60"></div>
                </div>
              </div>

              {/* Bio card */}
              <div className="glass rounded-2xl p-8">
                <h3 className="text-xl font-outfit font-bold text-tiburon-50 mb-4">
                  Desarrollador enfocado en innovación
                </h3>
                <p className="text-tiburon-300 leading-relaxed mb-4 text-sm">
                  Soy Santiago Icasuriaga, un desarrollador web front-end con
                  base en Uruguay. Me apasiona transformar ideas complejas en
                  interfaces web intuitivas, modernas y altamente optimizadas.
                </p>
                <div className="flex items-center gap-3 text-clover-400">
                  <Calendar size={18} />
                  <span className="text-sm font-medium">
                    Disponible para nuevos desafíos
                  </span>
                </div>
              </div>
            </div>

            {/* Skills organized - 7 cols */}
            <div className="lg:col-span-7 space-y-8">
              {/* Herramientas Block */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-tiburon-800 pb-3">
                  <div className="p-2 rounded-lg bg-stratos-500/10">
                    <Laptop size={20} className="text-stratos-400" />
                  </div>
                  <h3 className="text-xl font-outfit font-bold text-tiburon-50">
                    Herramientas
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {skills.herramientas.map((group) => (
                    <div
                      key={group.category}
                      className="glass rounded-xl p-5 space-y-4"
                    >
                      <h4 className="text-xs font-bold text-stratos-300 uppercase tracking-widest">
                        {group.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <SkillBadge
                            key={skill}
                            skill={skill}
                            variant="primary"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Habilidades Block */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-tiburon-800 pb-3">
                  <div className="p-2 rounded-lg bg-clover-500/10">
                    <Wrench size={20} className="text-clover-400" />
                  </div>
                  <h3 className="text-xl font-outfit font-bold text-tiburon-50">
                    Habilidades
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {skills.habilidades.map((group) => (
                    <div
                      key={group.category}
                      className="glass rounded-xl p-5 space-y-4"
                    >
                      <h4 className="text-xs font-bold text-clover-300 uppercase tracking-widest">
                        {group.category}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((skill) => (
                          <SkillBadge
                            key={skill}
                            skill={skill}
                            variant="secondary"
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

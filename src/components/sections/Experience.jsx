// components/sections/Experience.jsx
import React from "react";
import ExperienceCard from "../ui/ExperienceCard.jsx";

const Experience = ({ experience, isVisible }) => {
  return (
    <section id="experience" className="relative py-24">
      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/20 mb-4">
              Trayectoria
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-tiburon-50 mb-4">
              Experiencia <span className="text-gradient">Profesional</span>
            </h2>
            <p className="text-tiburon-400 max-w-lg mx-auto">
              Mi camino en el desarrollo web — desde el aprendizaje hasta la
              creación de soluciones reales.
            </p>
          </div>

          {/* Timeline */}
          <div>
            {experience.map((exp, index) => (
              <ExperienceCard
                key={index}
                experience={exp}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

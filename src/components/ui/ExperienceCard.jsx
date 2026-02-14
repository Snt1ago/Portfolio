// components/ui/ExperienceCard.jsx
import React from "react";
import SkillBadge from "./SkillBadge.jsx";
import { CheckCircle2 } from "lucide-react";

const ExperienceCard = ({ experience, index, isVisible }) => {
  return (
    <div className="relative flex gap-6 md:gap-10">
      {/* Timeline connector */}
      <div className="hidden sm:flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-gradient-to-br from-stratos-500 to-clover-500 ring-4 ring-tiburon-950 z-10 shrink-0" />
        <div className="w-px flex-1 bg-gradient-to-b from-stratos-500/40 to-transparent" />
      </div>

      {/* Card */}
      <div
        className={`flex-1 glass rounded-2xl p-6 sm:p-8 mb-8 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
        style={{
          transitionDelay: isVisible ? `${index * 200}ms` : "0ms",
        }}
      >
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
          <div>
            <h3 className="text-lg font-outfit font-bold text-tiburon-50">
              {experience.position}
            </h3>
            <p className="text-stratos-400 font-semibold text-sm">
              {experience.company}
            </p>
          </div>
          <span className="shrink-0 px-3 py-1 rounded-full text-xs font-medium bg-tiburon-800 text-tiburon-300 border border-tiburon-700/50">
            {experience.period}
          </span>
        </div>

        <ul className="space-y-2.5 mb-5">
          {experience.description.map((item, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm text-tiburon-300"
            >
              <CheckCircle2
                size={16}
                className="text-clover-500 shrink-0 mt-0.5"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {experience.tech.map((tech) => (
            <SkillBadge key={tech} skill={tech} variant="outline" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;

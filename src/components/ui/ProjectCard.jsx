// components/ui/ProjectCard.jsx
import React from "react";
import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({ project, index, isVisible }) => {
  return (
    <div
      className={`group relative rounded-2xl overflow-hidden bg-tiburon-900/80 border border-tiburon-800/50 gradient-border transition-all duration-500 hover:shadow-2xl hover:shadow-stratos-500/10 hover:-translate-y-2 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{
        transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
      }}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tiburon-950 via-tiburon-950/40 to-transparent" />

        {/* Overlay links */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <a
            href={project.demo}
            className="p-2.5 rounded-xl glass text-tiburon-50 hover:text-clover-400 transition-colors"
            title="Ver Demo"
          >
            <ExternalLink size={16} />
          </a>
          <a
            href={project.github}
            className="p-2.5 rounded-xl glass text-tiburon-50 hover:text-stratos-400 transition-colors"
            title="Ver Código"
          >
            <Github size={16} />
          </a>
        </div>

        {/* Title on image */}
        <div className="absolute bottom-4 left-5 right-5">
          <h3 className="text-lg font-outfit font-bold text-tiburon-50">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <p className="text-sm text-tiburon-300 mb-4 leading-relaxed">
          {project.description}
        </p>
        <p className="text-xs font-semibold text-clover-400 mb-4">
          {project.metrics}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-tiburon-800 text-tiburon-300 border border-tiburon-700/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

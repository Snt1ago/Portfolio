// pages/ProjectDetail.jsx
import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  Calendar,
  Layers,
  Wrench,
  Sparkles,
  Brain,
  CheckCircle2,
  Lightbulb,
  Rocket,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData.js";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = portfolioData.projects.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-tiburon-950 flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-outfit font-bold text-tiburon-50 mb-4">
            Proyecto no encontrado
          </h1>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-stratos-400 hover:text-stratos-300 transition-colors"
          >
            <ArrowLeft size={18} />
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-tiburon-950 font-lexend">
      {/* Floating back button */}
      <Link
        to="/"
        className="fixed top-6 left-6 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass text-tiburon-200 hover:text-tiburon-50 hover:bg-tiburon-700/60 transition-all text-sm font-medium shadow-lg shadow-black/20"
      >
        <ArrowLeft size={16} />
        Volver
      </Link>

      {/* Hero image */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-tiburon-950 via-tiburon-950/60 to-tiburon-950/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 -mt-24">
        {/* Title block */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-stratos-500/15 text-stratos-400 border border-stratos-500/20">
              Proyecto
            </span>
            <span className="flex items-center gap-1.5 text-xs text-tiburon-400">
              <Calendar size={14} />
              {project.period}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-tiburon-400">
              <Layers size={14} />
              {project.methodology}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-outfit font-bold text-tiburon-50 mb-6">
            {project.title}
          </h1>

          <p className="text-lg text-tiburon-300 leading-relaxed mb-6">
            {project.fullDescription}
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-stratos-600 to-stratos-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-stratos-500/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Github size={18} />
              Ver repositorio
            </a>
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-tiburon-100 font-semibold text-sm hover:bg-tiburon-700/60 transition-all duration-300 hover:-translate-y-0.5"
              >
                <ExternalLink size={18} />
                Demo en vivo
              </a>
            )}
          </div>
        </div>

        {/* Insights cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-stratos-500/15">
                <Lightbulb size={18} className="text-stratos-400" />
              </div>
              <h3 className="text-sm font-semibold text-tiburon-200 uppercase tracking-wider">
                Solución
              </h3>
            </div>
            <p className="text-sm text-tiburon-300 leading-relaxed">
              {project.solution}
            </p>
          </div>
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-clover-500/15">
                <Rocket size={18} className="text-clover-400" />
              </div>
              <h3 className="text-sm font-semibold text-tiburon-200 uppercase tracking-wider">
                Valor 2026
              </h3>
            </div>
            <p className="text-sm text-tiburon-300 leading-relaxed">
              {project.value}
            </p>
          </div>
        </div>

        {/* Stack */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-tiburon-800">
              <Wrench size={18} className="text-tiburon-200" />
            </div>
            <h2 className="text-xl font-outfit font-bold text-tiburon-50">
              Stack Tecnológico
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.stack.map((item) => (
              <div
                key={item.label}
                className="glass rounded-xl p-4 flex flex-col"
              >
                <span className="text-xs font-semibold text-stratos-400 uppercase tracking-wider mb-1">
                  {item.label}
                </span>
                <span className="text-sm text-tiburon-200">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-tiburon-800">
              <Sparkles size={18} className="text-tiburon-200" />
            </div>
            <h2 className="text-xl font-outfit font-bold text-tiburon-50">
              Funcionalidades Clave
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {project.features.map((feature, i) => {
              const [title, ...rest] = feature.split(": ");
              const desc = rest.join(": ");
              return (
                <div key={i} className="glass rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-clover-500 shrink-0 mt-0.5"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-tiburon-100 mb-1">
                        {title}
                      </h4>
                      {desc && (
                        <p className="text-xs text-tiburon-400">{desc}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenges */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-tiburon-800">
              <Brain size={18} className="text-tiburon-200" />
            </div>
            <h2 className="text-xl font-outfit font-bold text-tiburon-50">
              Desafíos Técnicos y Soluciones
            </h2>
          </div>
          <div className="space-y-4">
            {project.challenges.map((challenge, i) => (
              <div key={i} className="glass rounded-xl p-5">
                <p className="text-sm font-semibold text-tiburon-100 mb-2">
                  🔴 {challenge.problem}
                </p>
                <div className="flex items-start gap-2">
                  <span className="text-clover-400 font-bold text-xs mt-0.5">
                    ✅
                  </span>
                  <p className="text-sm text-tiburon-300">
                    {challenge.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;

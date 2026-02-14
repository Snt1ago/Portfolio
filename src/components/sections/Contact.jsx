// components/sections/Contact.jsx
import React, { useState } from "react";
import {
  Mail,
  Linkedin,
  Github,
  Send,
  MapPin,
  CheckCircle,
} from "lucide-react";

const Contact = ({ personalData, isVisible }) => {
  const [formState, setFormState] = useState("idle"); // idle | sending | sent

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormState("sending");

    const formData = new FormData(e.target);

    try {
      await fetch("https://formspree.io/f/mpwryqep", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
      setFormState("sent");
      e.target.reset();
      setTimeout(() => setFormState("idle"), 4000);
    } catch {
      setFormState("idle");
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* BG gradient */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-t from-stratos-950/80 via-stratos-900/20 to-transparent rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {/* Section header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-stratos-400 bg-stratos-500/10 border border-stratos-500/20 mb-4">
              Contacto
            </span>
            <h2 className="text-3xl sm:text-4xl font-outfit font-bold text-tiburon-50 mb-4">
              ¿Listo para{" "}
              <span className="text-gradient">trabajar juntos?</span>
            </h2>
            <p className="text-tiburon-400 max-w-lg mx-auto">
              Estoy disponible para nuevos proyectos freelance. ¡Hablemos sobre
              tu próxima idea!
            </p>
          </div>

          {/* Grid: Info + Form */}
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Info sidebar — 2 cols */}
            <div className="lg:col-span-2 space-y-4">
              {/* Email */}
              <a
                href={`mailto:${personalData.email}`}
                className="group flex items-center gap-4 p-5 rounded-2xl glass hover:bg-tiburon-800/60 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-stratos-500/10 text-stratos-400 group-hover:bg-stratos-500/20 transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-tiburon-400 mb-0.5">Email</p>
                  <p className="text-sm text-tiburon-100 font-medium">
                    {personalData.email}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl glass hover:bg-tiburon-800/60 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 transition-colors">
                  <Linkedin size={20} />
                </div>
                <div>
                  <p className="text-xs text-tiburon-400 mb-0.5">LinkedIn</p>
                  <p className="text-sm text-tiburon-100 font-medium">
                    Santiago Icasuriaga
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-5 rounded-2xl glass hover:bg-tiburon-800/60 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-tiburon-700/50 text-tiburon-200 group-hover:bg-tiburon-600/50 transition-colors">
                  <Github size={20} />
                </div>
                <div>
                  <p className="text-xs text-tiburon-400 mb-0.5">GitHub</p>
                  <p className="text-sm text-tiburon-100 font-medium">
                    @Snt1ago
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-5 rounded-2xl glass">
                <div className="p-3 rounded-xl bg-clover-500/10 text-clover-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-tiburon-400 mb-0.5">Ubicación</p>
                  <p className="text-sm text-tiburon-100 font-medium">
                    {personalData.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <div className="glass rounded-2xl p-6 sm:p-8">
                {formState === "sent" ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-4">
                    <div className="p-4 rounded-full bg-clover-500/20">
                      <CheckCircle size={32} className="text-clover-400" />
                    </div>
                    <h3 className="text-lg font-outfit font-bold text-tiburon-50">
                      ¡Mensaje enviado!
                    </h3>
                    <p className="text-sm text-tiburon-400 text-center">
                      Gracias por escribirme. Te responderé lo antes posible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="nombre"
                          className="block text-xs font-medium text-tiburon-300 mb-2"
                        >
                          Nombre
                        </label>
                        <input
                          type="text"
                          name="nombre"
                          id="nombre"
                          required
                          placeholder="Tu nombre"
                          className="w-full px-4 py-3 bg-tiburon-800/50 border border-tiburon-700/50 rounded-xl text-sm text-tiburon-100 placeholder-tiburon-500 focus:outline-none focus:border-stratos-500 focus:ring-1 focus:ring-stratos-500/50 transition-all"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-medium text-tiburon-300 mb-2"
                        >
                          Email
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="email"
                          required
                          placeholder="tu@email.com"
                          className="w-full px-4 py-3 bg-tiburon-800/50 border border-tiburon-700/50 rounded-xl text-sm text-tiburon-100 placeholder-tiburon-500 focus:outline-none focus:border-stratos-500 focus:ring-1 focus:ring-stratos-500/50 transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="asunto"
                        className="block text-xs font-medium text-tiburon-300 mb-2"
                      >
                        Asunto
                      </label>
                      <input
                        type="text"
                        name="asunto"
                        id="asunto"
                        placeholder="¿Sobre qué quieres hablar?"
                        className="w-full px-4 py-3 bg-tiburon-800/50 border border-tiburon-700/50 rounded-xl text-sm text-tiburon-100 placeholder-tiburon-500 focus:outline-none focus:border-stratos-500 focus:ring-1 focus:ring-stratos-500/50 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="mensaje"
                        className="block text-xs font-medium text-tiburon-300 mb-2"
                      >
                        Mensaje
                      </label>
                      <textarea
                        name="mensaje"
                        id="mensaje"
                        required
                        rows="4"
                        placeholder="Cuéntame sobre tu proyecto..."
                        className="w-full px-4 py-3 bg-tiburon-800/50 border border-tiburon-700/50 rounded-xl text-sm text-tiburon-100 placeholder-tiburon-500 focus:outline-none focus:border-stratos-500 focus:ring-1 focus:ring-stratos-500/50 transition-all resize-none"
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      disabled={formState === "sending"}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-stratos-600 to-stratos-500 text-white font-semibold text-sm hover:shadow-lg hover:shadow-stratos-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {formState === "sending" ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Enviar mensaje
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

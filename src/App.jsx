import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { portfolioData } from "./data/portfolioData.js";
import Navbar from "./components/layout/Navigation.jsx";
import Hero from "./components/sections/Hero.jsx";
import Projects from "./components/sections/Projects.jsx";
import About from "./components/sections/About.jsx";
import Experience from "./components/sections/Experience.jsx";
import Contact from "./components/sections/Contact.jsx";
import Footer from "./components/layout/Footer.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));

          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "-80px 0px -80px 0px",
      },
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        personalData={portfolioData.personal}
      />

      <Hero personalData={portfolioData.personal} isVisible={isVisible.hero} />

      <Projects
        projects={portfolioData.projects}
        isVisible={isVisible.projects}
      />

      <About skills={portfolioData.skills} isVisible={isVisible.about} />

      <Experience
        experience={portfolioData.experience}
        isVisible={isVisible.experience}
      />

      <Contact
        personalData={portfolioData.personal}
        isVisible={isVisible.contact}
      />

      <Footer personalData={portfolioData.personal} />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-tiburon-950 font-lexend">
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/proyecto/:slug" element={<ProjectDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

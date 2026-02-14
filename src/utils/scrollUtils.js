// utils/scrollUtils.js
export const scrollToSection = (sectionId) => {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
  });
};

export const getActiveSection = () => {
  const sections = document.querySelectorAll("section[id]");
  let activeSection = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < window.innerHeight / 2) {
      activeSection = section.id;
    }
  });

  return activeSection;
};

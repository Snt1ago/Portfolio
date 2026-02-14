// hooks/useIntersectionObserver.js
import { useState, useEffect } from "react";

export const useIntersectionObserver = (threshold = 0.3) => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold }
    );

    // Observer todas las secciones con id
    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [threshold]);

  return isVisible;
};
